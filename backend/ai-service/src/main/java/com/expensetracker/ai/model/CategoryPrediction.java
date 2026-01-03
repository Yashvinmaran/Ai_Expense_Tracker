package com.expensetracker.ai.model;

public class CategoryPrediction {

    private String category;
    private double confidence;

    public CategoryPrediction(String category, double confidence) {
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
