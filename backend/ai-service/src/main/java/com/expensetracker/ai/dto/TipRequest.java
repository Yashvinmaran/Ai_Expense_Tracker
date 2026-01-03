package com.expensetracker.ai.dto;

import jakarta.validation.constraints.NotEmpty;
import java.util.Map;

public class TipRequest {

    @NotEmpty
    private Map<String, Double> categoryTotals;

    public Map<String, Double> getCategoryTotals() {
        return categoryTotals;
    }

    public void setCategoryTotals(Map<String, Double> categoryTotals) {
        this.categoryTotals = categoryTotals;
    }
}
