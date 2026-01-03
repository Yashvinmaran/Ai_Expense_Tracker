package com.expensetracker.expense.service.impl;

import com.expensetracker.expense.dto.*;
import com.expensetracker.expense.model.*;
import com.expensetracker.expense.repository.*;
import com.expensetracker.expense.service.ExpenseService;
import com.expensetracker.expense.repository.ExpenseSpecification;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.*;

import java.io.OutputStream;
import java.io.PrintWriter;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
public class ExpenseServiceImpl implements ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final CategoryRepository categoryRepository;
    private final WalletRepository walletRepository;

    public ExpenseServiceImpl(ExpenseRepository expenseRepository,
                              CategoryRepository categoryRepository,
                              WalletRepository walletRepository) {
        this.expenseRepository = expenseRepository;
        this.categoryRepository = categoryRepository;
        this.walletRepository = walletRepository;
    }


    @Override
    public ExpenseResponse createExpense(ExpenseRequest req, Long userId) {
        req.setUserId(userId);
        Expense e = toEntity(req, new Expense());
        Expense saved = expenseRepository.save(e);
        adjustWalletBalanceOnCreate(saved);
        return toDto(saved);
    }

    @Override
    public ExpenseResponse updateExpense(Long id, ExpenseRequest req, Long userId) {
        Expense existing = expenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found"));
        if (!existing.getUserId().equals(userId)) throw new RuntimeException("Forbidden");
        
        // if wallet/amount change adjust balances accordingly
        BigDecimal oldAmount = existing.getAmount();
        Wallet oldWallet = existing.getWallet();

        req.setUserId(userId);
        existing = toEntity(req, existing);
        Expense saved = expenseRepository.save(existing);

        adjustWalletBalanceOnUpdate(oldWallet, oldAmount, saved);
        return toDto(saved);
    }

    @Override
    public ExpenseResponse getExpense(Long id, Long userId) {
        Expense e = expenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found"));
        if (!e.getUserId().equals(userId)) throw new RuntimeException("Forbidden");
        return toDto(e);
    }

    @Override
    public void deleteExpense(Long expenseId, Long userId) {
        Expense e = expenseRepository.findById(expenseId)
                .orElseThrow(() -> new RuntimeException("Expense not found"));
        if (!e.getUserId().equals(userId)) throw new RuntimeException("Forbidden");
        expenseRepository.delete(e);
        // refund wallet
        if (e.getWallet() != null) {
            Wallet w = e.getWallet();
            w.setBalance(w.getBalance().add(e.getAmount()));
            walletRepository.save(w);
        }
    }

    @Override
    public Page<ExpenseResponse> filterExpenses(ExpenseFilter filter, int page, int size, String sortBy, String order, Long userId) {
        Sort sort = Sort.by(Sort.Direction.fromString(order == null ? "DESC" : order), sortBy == null ? "expenseDate" : sortBy);
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, size), sort);

        var spec = ExpenseSpecification.filter(
                userId,
                filter == null ? null : filter.getFromDate(),
                filter == null ? null : filter.getToDate(),
                filter == null ? null : filter.getCategoryId(),
                filter == null ? null : filter.getWalletId(),
                filter == null ? null : filter.getMinAmount(),
                filter == null ? null : filter.getMaxAmount(),
                filter == null ? null : filter.getSearch()
        );

        Page<Expense> result = expenseRepository.findAll(spec, pageable);
        return result.map(this::toDto);
    }

    @Override
    public MonthlyReportDto getMonthlyReport(int year, int month, Long userId) {
        LocalDate start = LocalDate.of(year, month, 1);
        LocalDate end = start.withDayOfMonth(start.lengthOfMonth());
        LocalDateTime startDt = start.atStartOfDay();
        LocalDateTime endDt = end.atTime(LocalTime.MAX);

        List<Object[]> raw = expenseRepository.sumAmountByCategoryBetween(userId, startDt, endDt);
        Map<String, BigDecimal> byCategory = new HashMap<>();
        BigDecimal total = BigDecimal.ZERO;
        for (Object[] row : raw) {
            String cat = (String) row[0];
            BigDecimal sum = (BigDecimal) row[1];
            byCategory.put(cat, sum);
            total = total.add(sum);
        }


        // by wallet
        // we can compute similar aggregation using repository (left as simple approach)
        Map<String, BigDecimal> byWallet = new HashMap<>();
        // Query for wallet aggregation
        List<Object[]> walletRaw = expenseRepository.sumAmountByWalletBetween(userId, startDt, endDt);
        for (Object[] row : walletRaw) {
            String wallet = (String) row[0];
            BigDecimal sum = (BigDecimal) row[1];
            byWallet.put(wallet, sum);
        }

        return MonthlyReportDto.builder()
                .month(String.format("%04d-%02d", year, month))
                .total(total)
                .byCategory(byCategory)
                .byWallet(byWallet)
                .build();
    }


    @Override
    public byte[] exportCsv(Long userId) {
        LocalDate from = LocalDate.now().minusMonths(12);
        LocalDate to = LocalDate.now();
        LocalDateTime start = from.atStartOfDay();
        LocalDateTime end = to.atTime(LocalTime.MAX);
        List<Object[]> rows = expenseRepository.exportForUserBetween(userId, start, end);

        StringBuilder csv = new StringBuilder();
        csv.append("id,title,note,amount,expense_date,category,wallet\n");
        for (Object[] r : rows) {
            // native query columns: id, title, note, amount, expense_date, category, wallet
            csv.append(String.format("%s,%s,%s,%s,%s,%s,%s%n",
                    safe(r[0]), safe(r[1]), safe(r[2]), safe(r[3]), safe(r[4]), safe(r[5]), safe(r[6])));
        }
        return csv.toString().getBytes();
    }

    // ------------------------
    // Helpers
    // ------------------------
    private String safe(Object o) {
        return o == null ? "" : o.toString().replaceAll("[\\r\\n,]", " ");
    }

    private Expense toEntity(ExpenseRequest req, Expense e) {
        e.setUserId(req.getUserId());
        e.setTitle(req.getTitle());
        e.setNote(req.getNote());
        e.setAmount(req.getAmount());
        e.setExpenseDate(req.getExpenseDate());
        e.setCurrency(req.getCurrency() == null ? "USD" : req.getCurrency());

        if (req.getCategoryId() != null) {
            Category c = categoryRepository.findById(req.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            e.setCategory(c);
        } else {
            e.setCategory(null);
        }

        if (req.getWalletId() != null) {
            Wallet w = walletRepository.findById(req.getWalletId())
                    .orElseThrow(() -> new RuntimeException("Wallet not found"));
            e.setWallet(w);
        } else {
            e.setWallet(null);
        }
        return e;
    }

    private ExpenseResponse toDto(Expense e) {
        CategoryDto cat = e.getCategory() == null ? null : CategoryDto.builder()
                .id(e.getCategory().getId())
                .userId(e.getCategory().getUserId())
                .name(e.getCategory().getName())
                .color(e.getCategory().getColor())
                .build();
        WalletDto w = e.getWallet() == null ? null : WalletDto.builder()
                .id(e.getWallet().getId())
                .userId(e.getWallet().getUserId())
                .name(e.getWallet().getName())
                .balance(e.getWallet().getBalance())
                .currency(e.getWallet().getCurrency())
                .build();
        return ExpenseResponse.builder()
                .id(e.getId())
                .userId(e.getUserId())
                .title(e.getTitle())
                .note(e.getNote())
                .amount(e.getAmount())
                .expenseDate(e.getExpenseDate())
                .category(cat)
                .wallet(w)
                .currency(e.getCurrency())
                .createdAt(e.getCreatedAt())
                .updatedAt(e.getUpdatedAt())
                .build();
    }

    private void adjustWalletBalanceOnCreate(Expense saved) {
        if (saved.getWallet() != null) {
            Wallet w = saved.getWallet();
            if (w.getBalance() == null) w.setBalance(BigDecimal.ZERO);
            w.setBalance(w.getBalance().subtract(saved.getAmount()));
            walletRepository.save(w);
        }
    }

    private void adjustWalletBalanceOnUpdate(Wallet oldWallet, BigDecimal oldAmount, Expense saved) {
        Wallet newWallet = saved.getWallet();
        if (oldWallet != null && (newWallet == null || !oldWallet.getId().equals(newWallet.getId()))) {
            // refund old wallet
            oldWallet.setBalance(oldWallet.getBalance().add(oldAmount));
            walletRepository.save(oldWallet);
        }
        if (newWallet != null) {
            if (oldWallet != null && oldWallet.getId().equals(newWallet.getId())) {
                // same wallet: adjust by difference
                BigDecimal diff = saved.getAmount().subtract(oldAmount);
                newWallet.setBalance(newWallet.getBalance().subtract(diff));
            } else {
                // deduct from new wallet
                newWallet.setBalance(newWallet.getBalance().subtract(saved.getAmount()));
            }
            walletRepository.save(newWallet);
        }
    }
}
