package com.expensetracker.ai.service;

import com.expensetracker.ai.model.CategoryPrediction;
import com.expensetracker.ai.service.rules.CategoryRuleEngine;
import org.springframework.stereotype.Service;

@Service
public class CategorizationService {

    public CategoryPrediction categorize(String description) {
        return CategoryRuleEngine.predict(description);
    }
}
