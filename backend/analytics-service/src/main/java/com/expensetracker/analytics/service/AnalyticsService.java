package com.expensetracker.analytics.service;

import com.expensetracker.analytics.client.ExpenseServiceClient;
import com.expensetracker.analytics.constants.AnalyticsConstants;
import com.expensetracker.analytics.dto.CategoryBreakdown;
import com.expensetracker.analytics.dto.MonthlyReport;
import com.expensetracker.analytics.dto.SpendingTrend;
import com.expensetracker.analytics.exception.AnalyticsException;
import com.expensetracker.analytics.model.AnalyticsData;
import com.expensetracker.analytics.repository.AnalyticsRepository;
import com.expensetracker.analytics.util.ValidationUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {
    
    private static final Logger log = LoggerFactory.getLogger(AnalyticsService.class);

    private final AnalyticsRepository analyticsRepository;
    private final ExpenseServiceClient expenseServiceClient;

    public AnalyticsService(AnalyticsRepository analyticsRepository, 
                          ExpenseServiceClient expenseServiceClient) {
        this.analyticsRepository = analyticsRepository;
        this.expenseServiceClient = expenseServiceClient;
    }

    public MonthlyReport getMonthlyReport(int year, int month, Long userId) {
        log.debug("Getting monthly report for year={}, month={}, userId={}", year, month, userId);
        
        // Validate input parameters
        ValidationUtils.validateAnalyticsParameters(userId, year, month);
        
        try {
            // Get data from expense service
            Map<String, Object> expenseData = expenseServiceClient.getMonthlyReport(year, month, userId);
            
            // Validate response data
            ValidationUtils.validateDataNotNull(expenseData, "expense service response");
            
            // Process and return monthly report
            @SuppressWarnings("unchecked")
            Map<String, BigDecimal> byCategory = (Map<String, BigDecimal>) expenseData.get("byCategory");
            return new MonthlyReport(
                    String.format(AnalyticsConstants.MONTH_YEAR_FORMAT, year, month),
                    BigDecimal.valueOf((Double) expenseData.get("total")),
                    BigDecimal.valueOf((Double) expenseData.get("average")),
                    byCategory
            );
                    
        } catch (ClassCastException e) {
            log.error("Error processing expense data for year={}, month={}, userId={}", year, month, userId, e);
            throw new AnalyticsException("DATA_PROCESSING_ERROR", "Invalid data format received from expense service");
        }
    }

    public List<SpendingTrend> getSpendingTrends(Long userId, int months) {
        log.debug("Getting spending trends for userId={}, months={}", userId, months);
        
        // Validate input parameters
        ValidationUtils.validateTrendParameters(userId, months);
        
        List<SpendingTrend> trends = new ArrayList<>();
        
        try {
            // Calculate trends for the last N months
            LocalDate endDate = LocalDate.now();
            LocalDate startDate = endDate.minusMonths(months - 1);
            
            for (int i = 0; i < months; i++) {
                LocalDate monthDate = startDate.plusMonths(i);
                int year = monthDate.getYear();
                int month = monthDate.getMonthValue();
                
                Map<String, Object> data = expenseServiceClient.getMonthlyReport(year, month, userId);
                
                ValidationUtils.validateDataNotNull(data, "monthly data for " + year + "-" + month);
                
                @SuppressWarnings("unchecked")
                Map<String, Object> dataMap = (Map<String, Object>) data;
                trends.add(new SpendingTrend(
                        String.format(AnalyticsConstants.MONTH_YEAR_FORMAT, year, month),
                        BigDecimal.valueOf((Double) dataMap.get("total"))
                ));
            }
            
            log.debug("Successfully retrieved {} spending trends for userId={}", trends.size(), userId);
            return trends;
            
        } catch (ClassCastException e) {
            log.error("Error processing spending trends for userId={}, months={}", userId, months, e);
            throw new AnalyticsException("DATA_PROCESSING_ERROR", "Invalid data format received from expense service");
        }
    }

    public List<CategoryBreakdown> getCategoryBreakdown(Long userId, int year, int month) {
        log.debug("Getting category breakdown for year={}, month={}, userId={}", year, month, userId);
        
        // Validate input parameters
        ValidationUtils.validateAnalyticsParameters(userId, year, month);
        
        try {
            Map<String, Object> data = expenseServiceClient.getMonthlyReport(year, month, userId);
            ValidationUtils.validateDataNotNull(data, "expense service response");
            
            @SuppressWarnings("unchecked")
            Map<String, BigDecimal> categoryData = (Map<String, BigDecimal>) data.get("byCategory");
            ValidationUtils.validateDataNotNull(categoryData, "category breakdown data");
            
            List<CategoryBreakdown> breakdown = categoryData.entrySet().stream()
                    .map(entry -> new CategoryBreakdown(
                            entry.getKey(),
                            entry.getValue(),
                            calculatePercentage(entry.getValue(), categoryData)
                    ))
                    .sorted((a, b) -> b.getAmount().compareTo(a.getAmount()))
                    .collect(Collectors.toList());
            
            log.debug("Successfully retrieved {} categories for userId={}", breakdown.size(), userId);
            return breakdown;
            
        } catch (ClassCastException e) {
            log.error("Error processing category breakdown for year={}, month={}, userId={}", year, month, userId, e);
            throw new AnalyticsException("DATA_PROCESSING_ERROR", "Invalid data format received from expense service");
        }
    }

    public Map<String, Object> getSpendingInsights(Long userId, int year, int month) {
        log.debug("Getting spending insights for year={}, month={}, userId={}", year, month, userId);
        
        // Validate input parameters
        ValidationUtils.validateAnalyticsParameters(userId, year, month);
        
        Map<String, Object> insights = new HashMap<>();
        
        try {
            // Get current month data
            @SuppressWarnings("unchecked")
            Map<String, Object> currentData = (Map<String, Object>) expenseServiceClient.getMonthlyReport(year, month, userId);
            ValidationUtils.validateDataNotNull(currentData, "current month data");
            
            // Get previous month data for comparison
            LocalDate prevMonth = LocalDate.of(year, month, 1).minusMonths(1);
            @SuppressWarnings("unchecked")
            Map<String, Object> prevData = (Map<String, Object>) expenseServiceClient.getMonthlyReport(
                    prevMonth.getYear(), prevMonth.getMonthValue(), userId);
            ValidationUtils.validateDataNotNull(prevData, "previous month data");
            
            BigDecimal currentTotal = BigDecimal.valueOf((Double) currentData.get("total"));
            BigDecimal prevTotal = BigDecimal.valueOf((Double) prevData.get("total"));
            
            // Calculate change percentage
            BigDecimal changePercentage = prevTotal.compareTo(BigDecimal.ZERO) == 0 
                    ? BigDecimal.ZERO 
                    : currentTotal.subtract(prevTotal).multiply(BigDecimal.valueOf(100))
                            .divide(prevTotal, 2, BigDecimal.ROUND_HALF_UP);
            
            // Determine trend using constants
            String trend = changePercentage.compareTo(BigDecimal.ZERO) > 0 
                    ? AnalyticsConstants.TREND_INCREASING 
                    : changePercentage.compareTo(BigDecimal.ZERO) < 0 
                            ? AnalyticsConstants.TREND_DECREASING 
                            : AnalyticsConstants.TREND_STABLE;
            
            insights.put("currentMonthTotal", currentTotal);
            insights.put("previousMonthTotal", prevTotal);
            insights.put("changePercentage", changePercentage);
            insights.put("trend", trend);
            
            // Find highest spending category
            @SuppressWarnings("unchecked")
            Map<String, BigDecimal> categoryData = (Map<String, BigDecimal>) currentData.get("byCategory");
            ValidationUtils.validateDataNotNull(categoryData, "category data");
            
            String topCategory = categoryData.entrySet().stream()
                    .max(Map.Entry.comparingByValue())
                    .map(Map.Entry::getKey)
                    .orElse(AnalyticsConstants.UNKNOWN_CATEGORY);
            
            insights.put("topSpendingCategory", topCategory);
            insights.put("topCategoryAmount", categoryData.get(topCategory));
            
            log.debug("Successfully generated spending insights for userId={}", userId);
            return insights;
            
        } catch (ClassCastException e) {
            log.error("Error processing spending insights for year={}, month={}, userId={}", year, month, userId, e);
            throw new AnalyticsException("DATA_PROCESSING_ERROR", "Invalid data format received from expense service");
        }
    }

    public void updateAnalyticsData(Long userId) {
        log.info("Updating analytics data for userId={}", userId);
        
        // Validate input parameter
        ValidationUtils.validateUserId(userId);
        
        try {
            LocalDate today = LocalDate.now();
            LocalDate startOfMonth = today.withDayOfMonth(1);
            
            @SuppressWarnings("unchecked")
            Map<String, Object> monthlyData = (Map<String, Object>) expenseServiceClient.getExpenseSummary(
                    userId, 
                    startOfMonth.format(java.time.format.DateTimeFormatter.ofPattern(AnalyticsConstants.DATE_FORMAT)), 
                    today.format(java.time.format.DateTimeFormatter.ofPattern(AnalyticsConstants.DATE_FORMAT)));
            
            ValidationUtils.validateDataNotNull(monthlyData, "monthly data summary");
            
            AnalyticsData analyticsData = new AnalyticsData(
                    null, // id will be auto-generated
                    userId,
                    today,
                    (Double) monthlyData.get("totalAmount"),
                    serializeToJson(monthlyData.get("byCategory")),
                    serializeToJson(monthlyData.get("trends")),
                    null, // createdAt will be auto-set
                    null  // updatedAt will be auto-set
            );
            
            analyticsRepository.save(analyticsData);
            log.info("Successfully updated analytics data for userId={}", userId);
            
        } catch (ClassCastException e) {
            log.error("Error updating analytics data for userId={}", userId, e);
            throw new AnalyticsException("DATA_PROCESSING_ERROR", "Invalid data format received from expense service");
        }
    }

    private BigDecimal calculatePercentage(BigDecimal amount, Map<String, BigDecimal> totalMap) {
        BigDecimal total = totalMap.values().stream()
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        if (total.compareTo(BigDecimal.ZERO) == 0) {
            return BigDecimal.ZERO;
        }
        
        return amount.multiply(BigDecimal.valueOf(100))
                .divide(total, 2, BigDecimal.ROUND_HALF_UP);
    }

    private String serializeToJson(Object data) {
        try {
            return new com.fasterxml.jackson.databind.ObjectMapper()
                    .writeValueAsString(data);
        } catch (Exception e) {
            return "{}";
        }
    }
}
