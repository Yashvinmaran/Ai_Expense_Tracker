package com.expensetracker.analytics.controller;

import com.expensetracker.analytics.constants.AnalyticsConstants;
import com.expensetracker.analytics.dto.CategoryBreakdown;
import com.expensetracker.analytics.dto.MonthlyReport;
import com.expensetracker.analytics.dto.SpendingTrend;
import com.expensetracker.analytics.service.AnalyticsService;
import com.expensetracker.analytics.util.ValidationUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@Tag(name = "Analytics Controller")
public class AnalyticsController {
    
    private static final Logger log = LoggerFactory.getLogger(AnalyticsController.class);

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    // ➤ Health Check
    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("Analytics Service is running");
    }

    @GetMapping("/monthly-report")
    @Operation(summary = "Get monthly expense report")
    public ResponseEntity<MonthlyReport> getMonthlyReport(
            @Parameter(description = "Year", required = true) 
            @RequestParam @Min(AnalyticsConstants.MIN_YEAR) int year,
            @Parameter(description = "Month", required = true) 
            @RequestParam @Min(1) @Max(12) int month,
            @Parameter(description = "User ID", required = true) 
            @RequestParam @NotNull @Min(1) Long userId) {
        
        log.info("Received request for monthly report: year={}, month={}, userId={}", year, month, userId);
        
        try {
            MonthlyReport report = analyticsService.getMonthlyReport(year, month, userId);
            log.debug("Successfully generated monthly report for userId={}", userId);
            return ResponseEntity.ok(report);
        } catch (Exception e) {
            log.error("Error generating monthly report for year={}, month={}, userId={}", year, month, userId, e);
            throw e; // Let GlobalExceptionHandler handle it
        }
    }

    @GetMapping("/spending-trends")
    @Operation(summary = "Get spending trends over time")
    public ResponseEntity<List<SpendingTrend>> getSpendingTrends(
            @Parameter(description = "User ID", required = true) 
            @RequestParam @NotNull @Min(1) Long userId,
            @Parameter(description = "Number of months to analyze") 
            @RequestParam(defaultValue = "6") 
            @Min(1) @Max(AnalyticsConstants.MAX_MONTHS_FOR_TRENDS) int months) {
        
        log.info("Received request for spending trends: userId={}, months={}", userId, months);
        
        try {
            List<SpendingTrend> trends = analyticsService.getSpendingTrends(userId, months);
            log.debug("Successfully retrieved {} spending trends for userId={}", trends.size(), userId);
            return ResponseEntity.ok(trends);
        } catch (Exception e) {
            log.error("Error retrieving spending trends for userId={}, months={}", userId, months, e);
            throw e; // Let GlobalExceptionHandler handle it
        }
    }

    @GetMapping("/category-breakdown")
    @Operation(summary = "Get category breakdown for a specific month")
    public ResponseEntity<List<CategoryBreakdown>> getCategoryBreakdown(
            @Parameter(description = "User ID", required = true) 
            @RequestParam @NotNull @Min(1) Long userId,
            @Parameter(description = "Year", required = true) 
            @RequestParam @Min(AnalyticsConstants.MIN_YEAR) int year,
            @Parameter(description = "Month", required = true) 
            @RequestParam @Min(1) @Max(12) int month) {
        
        log.info("Received request for category breakdown: year={}, month={}, userId={}", year, month, userId);
        
        try {
            List<CategoryBreakdown> breakdown = analyticsService.getCategoryBreakdown(userId, year, month);
            log.debug("Successfully retrieved {} categories for userId={}", breakdown.size(), userId);
            return ResponseEntity.ok(breakdown);
        } catch (Exception e) {
            log.error("Error retrieving category breakdown for year={}, month={}, userId={}", year, month, userId, e);
            throw e; // Let GlobalExceptionHandler handle it
        }
    }

    @GetMapping("/insights")
    @Operation(summary = "Get spending insights and analysis")
    public ResponseEntity<Map<String, Object>> getSpendingInsights(
            @Parameter(description = "User ID", required = true) 
            @RequestParam @NotNull @Min(1) Long userId,
            @Parameter(description = "Year", required = true) 
            @RequestParam @Min(AnalyticsConstants.MIN_YEAR) int year,
            @Parameter(description = "Month", required = true) 
            @RequestParam @Min(1) @Max(12) int month) {
        
        log.info("Received request for spending insights: year={}, month={}, userId={}", year, month, userId);
        
        try {
            Map<String, Object> insights = analyticsService.getSpendingInsights(userId, year, month);
            log.debug("Successfully generated spending insights for userId={}", userId);
            return ResponseEntity.ok(insights);
        } catch (Exception e) {
            log.error("Error generating spending insights for year={}, month={}, userId={}", year, month, userId, e);
            throw e; // Let GlobalExceptionHandler handle it
        }
    }

    @PostMapping("/update-analytics")
    @Operation(summary = "Update analytics data (typically called by scheduler)")
    public ResponseEntity<String> updateAnalytics(
            @Parameter(description = "User ID", required = true) 
            @RequestParam @NotNull @Min(1) Long userId) {
        
        log.info("Received request to update analytics data for userId={}", userId);
        
        try {
            analyticsService.updateAnalyticsData(userId);
            log.debug("Successfully updated analytics data for userId={}", userId);
            return ResponseEntity.ok("Analytics data updated successfully");
        } catch (Exception e) {
            log.error("Error updating analytics data for userId={}", userId, e);
            throw e; // Let GlobalExceptionHandler handle it
        }
    }
}
