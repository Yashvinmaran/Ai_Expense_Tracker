package com.expensetracker.ai.service.rules;

import com.expensetracker.ai.model.CategoryPrediction;

import java.util.Map;

public class CategoryRuleEngine {

    private static final Map<String, String> KEYWORDS = Map.of(
            "zomato", "Food",
            "swiggy", "Food",
            "uber", "Transport",
            "ola", "Transport",
            "netflix", "Entertainment",
            "amazon", "Shopping"
    );

    public static CategoryPrediction predict(String description) {
        String text = description.toLowerCase();

        for (var entry : KEYWORDS.entrySet()) {
            if (text.contains(entry.getKey())) {
                return new CategoryPrediction(entry.getValue(), 0.85);
            }
        }
        return new CategoryPrediction("Others", 0.40);
    }
}
