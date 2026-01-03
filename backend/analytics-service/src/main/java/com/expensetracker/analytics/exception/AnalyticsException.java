package com.expensetracker.analytics.exception;

/**
 * Custom exception for Analytics Service specific errors
 */
public class AnalyticsException extends RuntimeException {
    
    private final String errorCode;
    private final Object[] args;
    
    public AnalyticsException(String message) {
        super(message);
        this.errorCode = "ANALYTICS_ERROR";
        this.args = new Object[0];
    }
    
    public AnalyticsException(String message, Throwable cause) {
        super(message, cause);
        this.errorCode = "ANALYTICS_ERROR";
        this.args = new Object[0];
    }
    
    public AnalyticsException(String errorCode, String message, Object... args) {
        super(message);
        this.errorCode = errorCode;
        this.args = args;
    }
    
    public AnalyticsException(String errorCode, String message, Throwable cause, Object... args) {
        super(message, cause);
        this.errorCode = errorCode;
        this.args = args;
    }
    
    public String getErrorCode() {
        return errorCode;
    }
    
    public Object[] getArgs() {
        return args;
    }
}
