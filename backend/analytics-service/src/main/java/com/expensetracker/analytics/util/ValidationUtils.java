package com.expensetracker.analytics.util;

import com.expensetracker.analytics.constants.AnalyticsConstants;
import com.expensetracker.analytics.exception.AnalyticsException;

import java.time.LocalDate;

/**
 * Utility class for input validation in Analytics Service
 */
public final class ValidationUtils {
    
    private ValidationUtils() {
        throw new UnsupportedOperationException("Utility class cannot be instantiated");
    }
    
    /**
     * Validates user ID parameter
     * @param userId the user ID to validate
     * @throws AnalyticsException if userId is invalid
     */
    public static void validateUserId(Long userId) {
        if (userId == null || userId <= 0) {
            throw new AnalyticsException(
                "INVALID_USER_ID", 
                AnalyticsConstants.INVALID_USER_ID_MESSAGE
            );
        }
    }
    
    /**
     * Validates year parameter
     * @param year the year to validate
     * @throws AnalyticsException if year is invalid
     */
    public static void validateYear(int year) {
        int currentYear = LocalDate.now().getYear();
        if (year < AnalyticsConstants.MIN_YEAR || year > (currentYear + AnalyticsConstants.MAX_FUTURE_YEAR_OFFSET)) {
            throw new AnalyticsException(
                "INVALID_YEAR",
                AnalyticsConstants.INVALID_YEAR_MESSAGE
            );
        }
    }
    
    /**
     * Validates month parameter
     * @param month the month to validate (1-12)
     * @throws AnalyticsException if month is invalid
     */
    public static void validateMonth(int month) {
        if (month < 1 || month > 12) {
            throw new AnalyticsException(
                "INVALID_MONTH",
                AnalyticsConstants.INVALID_MONTH_MESSAGE
            );
        }
    }
    
    /**
     * Validates months parameter for trend analysis
     * @param months the number of months to validate
     * @throws AnalyticsException if months is invalid
     */
    public static void validateMonthsRange(int months) {
        if (months < 1 || months > AnalyticsConstants.MAX_MONTHS_FOR_TRENDS) {
            throw new AnalyticsException(
                "INVALID_MONTHS_RANGE",
                AnalyticsConstants.INVALID_MONTHS_RANGE_MESSAGE
            );
        }
    }
    
    /**
     * Validates all common parameters for analytics methods
     * @param userId user ID
     * @param year year
     * @param month month
     */
    public static void validateAnalyticsParameters(Long userId, int year, int month) {
        validateUserId(userId);
        validateYear(year);
        validateMonth(month);
    }
    
    /**
     * Validates parameters for trend analysis
     * @param userId user ID
     * @param months number of months
     */
    public static void validateTrendParameters(Long userId, int months) {
        validateUserId(userId);
        validateMonthsRange(months);
    }
    
    /**
     * Validates that a data object is not null
     * @param data the data object to validate
     * @param dataName the name of the data for error message
     * @throws AnalyticsException if data is null
     */
    public static void validateDataNotNull(Object data, String dataName) {
        if (data == null) {
            throw new AnalyticsException(
                "NULL_DATA",
                "Data for {} cannot be null", dataName
            );
        }
    }
}
