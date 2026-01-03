package com.expensetracker.ai.dto;

import java.time.LocalDate;
import java.util.List;

public class ForecastResponse {

    private List<Point> forecast;

    public ForecastResponse(List<Point> forecast) {
        this.forecast = forecast;
    }

    public List<Point> getForecast() {
        return forecast;
    }

    public static class Point {
        private LocalDate date;
        private double amount;

        public Point(LocalDate date, double amount) {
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
}
