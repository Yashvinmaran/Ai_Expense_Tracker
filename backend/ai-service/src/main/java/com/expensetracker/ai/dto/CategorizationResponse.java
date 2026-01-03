package com.expensetracker.ai.dto;

public class CategorizationResponse {

    private String category;
    private double confidence;

    public CategorizationResponse(String category, double confidence) {
        this.category = category;
        this.confidence = confidence;
    }

    public String getCategory() {
        return category;
    }

    public double getConfidence() {
        return confidence;
    }
}
