package com.expensetracker.budget.service;

import com.expensetracker.budget.dto.BudgetRequest;
import com.expensetracker.budget.dto.BudgetResponse;
import com.expensetracker.budget.model.Budget;
import com.expensetracker.budget.repository.BudgetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class BudgetService {

    private final BudgetRepository budgetRepository;
    private final BudgetCalculator calculator;

    public BudgetResponse createBudget(BudgetRequest request, Long userId) {
        Budget budget = new Budget();
        budget.setUserId(userId);
        budget.setYear(request.getYear());
        budget.setMonth(request.getMonth());
        budget.setMonthlyLimit(request.getMonthlyLimit());
        budget.setUsedAmount(0.0);

        budget.setUsagePercentage(0.0);
        budget.setAlertLevel(calculator.calculateAlertLevel(0));

        budgetRepository.save(budget);

        return mapToResponse(budget);
    }

    public BudgetResponse getBudget(Long userId, int year, int month) {
        Budget budget = budgetRepository
                .findByUserIdAndYearAndMonth(userId, year, month)
                .orElseThrow(() -> new RuntimeException("Budget not found"));

        return mapToResponse(budget);
    }

    private BudgetResponse mapToResponse(Budget budget) {
        BudgetResponse response = new BudgetResponse();
        response.setId(budget.getId());
        response.setMonthlyLimit(budget.getMonthlyLimit());
        response.setUsedAmount(budget.getUsedAmount());
        response.setUsagePercentage(budget.getUsagePercentage());
        response.setAlertLevel(budget.getAlertLevel().name());
        return response;
    }
}
