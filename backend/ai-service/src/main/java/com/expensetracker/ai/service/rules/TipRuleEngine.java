package com.expensetracker.ai.service.rules;

import com.expensetracker.ai.model.Tip;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public class TipRuleEngine {

    public static List<Tip> generate(Map<String, Double> categoryTotals) {

        List<Tip> tips = new ArrayList<>();

        categoryTotals.forEach((category, amount) -> {
            if (amount > 5000) {
                tips.add(new Tip(
                        "High spending detected in " + category,
                        "⚠️",
                        "HIGH"
                ));
            }
        });

        tips.add(new Tip(
                "Track expenses daily to save more",
                "💰",
                "LOW"
        ));

        return tips;
    }
}
