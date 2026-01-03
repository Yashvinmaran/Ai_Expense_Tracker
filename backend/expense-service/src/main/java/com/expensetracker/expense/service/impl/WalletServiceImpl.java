package com.expensetracker.expense.service.impl;

import com.expensetracker.expense.dto.wallet.WalletRequest;
import com.expensetracker.expense.dto.wallet.WalletResponse;
import com.expensetracker.expense.model.Wallet;
import com.expensetracker.expense.repository.WalletRepository;
import com.expensetracker.expense.service.WalletService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class WalletServiceImpl implements WalletService {

    private final WalletRepository walletRepository;

    public WalletServiceImpl(WalletRepository walletRepository) {
        this.walletRepository = walletRepository;
    }

    @Override
    public WalletResponse createWallet(WalletRequest request, Long userId) {
        request.setUserId(userId);
        if (request.getCurrency() == null) {
            request.setCurrency("USD");
        }
        Wallet wallet = toEntity(request, new Wallet());
        Wallet saved = walletRepository.save(wallet);
        return toDto(saved);
    }

    @Override
    public WalletResponse updateWallet(Long id, WalletRequest request, Long userId) {
        Wallet existing = walletRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Wallet not found"));
        if (!existing.getUserId().equals(userId)) throw new RuntimeException("Forbidden");
        
        request.setUserId(userId);
        if (request.getCurrency() == null) {
            request.setCurrency("USD");
        }
        existing = toEntity(request, existing);
        Wallet saved = walletRepository.save(existing);
        return toDto(saved);
    }

    @Override
    public void deleteWallet(Long id, Long userId) {
        Wallet wallet = walletRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Wallet not found"));
        if (!wallet.getUserId().equals(userId)) throw new RuntimeException("Forbidden");
        walletRepository.delete(wallet);
    }

    @Override
    public List<WalletResponse> getAllWallets(Long userId) {
        return walletRepository.findAllByUserId(userId).stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    private Wallet toEntity(WalletRequest request, Wallet wallet) {
        wallet.setUserId(request.getUserId());
        wallet.setName(request.getName());
        wallet.setBalance(request.getBalance());
        wallet.setCurrency(request.getCurrency());
        return wallet;
    }

    private WalletResponse toDto(Wallet wallet) {
        return WalletResponse.builder()
                .id(wallet.getId())
                .userId(wallet.getUserId())
                .name(wallet.getName())
                .balance(wallet.getBalance())
                .currency(wallet.getCurrency())
                .build();
    }
}
