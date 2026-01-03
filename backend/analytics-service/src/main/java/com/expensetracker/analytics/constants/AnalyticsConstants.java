package com.expensetracker.analytics.constants;

/**
 * Constants used throughout the Analytics Service
 */
public final class AnalyticsConstants {
    
    private AnalyticsConstants() {
        throw new UnsupportedOperationException("Utility class cannot be instantiated");
    }
    
    // Date formatting patterns
    public static final String MONTH_YEAR_FORMAT = "yyyy-MM";
    public static final String DATE_FORMAT = "yyyy-MM-dd";
    
    // Default values
    public static final int DEFAULT_MONTHS_FOR_TRENDS = 6;
    public static final int MAX_MONTHS_FOR_TRENDS = 24;
    public static final int MIN_YEAR = 2020;
    public static final int MAX_FUTURE_YEAR_OFFSET = 1;
    
    // Category names
    public static final String UNKNOWN_CATEGORY = "Unknown";
    
    // Trends
    public static final String TREND_INCREASING = "INCREASING";
    public static final String TREND_DECREASING = "DECREASING";
    public static final String TREND_STABLE = "STABLE";
    
    // Error messages
    public static final String INVALID_YEAR_MESSAGE = "Year must be between 2020 and current year + 1";
    public static final String INVALID_MONTH_MESSAGE = "Month must be between 1 and 12";
    public static final String INVALID_USER_ID_MESSAGE = "User ID must be positive";
    public static final String INVALID_MONTHS_RANGE_MESSAGE = "Months must be between 1 and 24";
    
    // Cache keys
    public static final String CACHE_MONTHLY_REPORT = "monthlyReport";
    public static final String CACHE_SPENDING_TRENDS = "spendingTrends";
    public static final String CACHE_CATEGORY_BREAKDOWN = "categoryBreakdown";
    public static final String CACHE_SPENDING_INSIGHTS = "spendingInsights";
}
