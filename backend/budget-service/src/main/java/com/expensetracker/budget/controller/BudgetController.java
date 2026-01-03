package com.expensetracker.budget.controller;

import com.expensetracker.budget.dto.BudgetRequest;
import com.expensetracker.budget.dto.BudgetResponse;
import com.expensetracker.budget.service.BudgetService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/budgets")
public class BudgetController {

    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService) {
        this.budgetService = budgetService;
    }

    // ➤ Health Check
    @GetMapping("/health")
    public String healthCheck() {
        return "Budget Service is running";
    }

    @PostMapping
    public BudgetResponse createBudget(
            @RequestBody BudgetRequest request,
            @RequestHeader("X-USER-ID") Long userId
    ) {
        return budgetService.createBudget(request, userId);
    }

    @GetMapping("/{year}/{month}")
    public BudgetResponse getBudget(
            @PathVariable int year,
            @PathVariable int month,
            @RequestHeader("X-USER-ID") Long userId
    ) {
        return budgetService.getBudget(userId, year, month);
    }
}
