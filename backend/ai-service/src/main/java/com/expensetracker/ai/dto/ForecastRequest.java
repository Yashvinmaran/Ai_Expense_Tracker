package com.expensetracker.ai.dto;

import jakarta.validation.constraints.Positive;

public class ForecastRequest {

    @Positive
    private double lastMonthTotal;

    public double getLastMonthTotal() {
        return lastMonthTotal;
    }

    public void setLastMonthTotal(double lastMonthTotal) {
        this.lastMonthTotal = lastMonthTotal;
    }
}
