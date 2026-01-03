package com.expensetracker.analytics.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.Map;

@FeignClient(name = "expense-service")
public interface ExpenseServiceClient {

    @GetMapping("/api/expenses/monthly-report")
    Map<String, Object> getMonthlyReport(
            @RequestParam int year,
            @RequestParam int month,
            @RequestParam Long userId);

    @GetMapping("/api/expenses/summary")
    Map<String, Object> getExpenseSummary(
            @RequestParam Long userId,
            @RequestParam(required = false) String fromDate,
            @RequestParam(required = false) String toDate);
}
