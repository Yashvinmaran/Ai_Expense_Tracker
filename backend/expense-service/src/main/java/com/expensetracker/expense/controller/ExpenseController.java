package com.expensetracker.expense.controller;


import com.expensetracker.expense.dto.*;
import com.expensetracker.expense.service.ExpenseService;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    private final ExpenseService expenseService;
    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    // ➤ Health Check
    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("Expense Service is running");
    }

    // ➤ Create Expense
    @PostMapping
    public ResponseEntity<ExpenseResponse> createExpense(
            @RequestBody ExpenseRequest request,
            @RequestHeader("X-USER-ID") Long userId
    ) {
        return ResponseEntity.ok(expenseService.createExpense(request, userId));
    }

    // ➤ Update Expense
    @PutMapping("/{id}")
    public ResponseEntity<ExpenseResponse> updateExpense(
            @PathVariable Long id,
            @RequestBody ExpenseRequest request,
            @RequestHeader("X-USER-ID") Long userId
    ) {
        return ResponseEntity.ok(expenseService.updateExpense(id, request, userId));
    }

    // ➤ Delete Expense
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteExpense(
            @PathVariable Long id,
            @RequestHeader("X-USER-ID") Long userId
    ) {
        expenseService.deleteExpense(id, userId);
        return ResponseEntity.ok("Expense deleted successfully.");
    }

    // ➤ Get one expense
    @GetMapping("/{id}")
    public ResponseEntity<ExpenseResponse> getExpense(
            @PathVariable Long id,
            @RequestHeader("X-USER-ID") Long userId
    ) {
        return ResponseEntity.ok(expenseService.getExpense(id, userId));
    }

    // ➤ List with filters + pagination + sorting
    @PostMapping("/filter")
    public ResponseEntity<Page<ExpenseResponse>> filterExpenses(
            @RequestBody ExpenseFilter filter,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "expenseDate") String sortBy,
            @RequestParam(defaultValue = "DESC") String order,
            @RequestHeader("X-USER-ID") Long userId
    ) {
        return ResponseEntity.ok(
                expenseService.filterExpenses(filter, page, size, sortBy, order, userId)
        );
    }

    // ➤ Monthly Report
    @GetMapping("/report/{year}/{month}")
    public ResponseEntity<MonthlyReportDto> monthlyReport(
            @PathVariable int year,
            @PathVariable int month,
            @RequestHeader("X-USER-ID") Long userId
    ) {
        return ResponseEntity.ok(expenseService.getMonthlyReport(year, month, userId));
    }

    // ➤ Export CSV
    @GetMapping("/export/csv")
    public ResponseEntity<byte[]> exportCsv(
            @RequestHeader("X-USER-ID") Long userId
    ) {
        byte[] csv = expenseService.exportCsv(userId);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=expenses.csv")
                .contentType(MediaType.TEXT_PLAIN)
                .body(csv);
    }
}
