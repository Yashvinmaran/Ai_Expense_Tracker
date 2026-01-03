package com.expensetracker.ai.model;

import java.time.LocalDate;

public class ForecastPoint {

    private LocalDate date;
    private double amount;

    public ForecastPoint(LocalDate date, double amount) {
        this.date = date;
        this.amount = amount;
    }

    public LocalDate getDate() {
        return date;
    }

    public double getAmount() {
        return amount;
    }
}
