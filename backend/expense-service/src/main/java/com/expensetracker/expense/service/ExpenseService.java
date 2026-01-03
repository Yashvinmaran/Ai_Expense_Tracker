
package com.expensetracker.expense.service;


import com.expensetracker.expense.dto.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.io.OutputStream;
import java.time.LocalDate;
import java.util.List;

public interface ExpenseService {
    ExpenseResponse createExpense(ExpenseRequest req, Long userId);
    ExpenseResponse updateExpense(Long id, ExpenseRequest req, Long userId);
    ExpenseResponse getExpense(Long id, Long userId);
    void deleteExpense(Long expenseId, Long userId);
    Page<ExpenseResponse> filterExpenses(ExpenseFilter filter, int page, int size, String sortBy, String order, Long userId);
    MonthlyReportDto getMonthlyReport(int year, int month, Long userId);
    byte[] exportCsv(Long userId);
}
