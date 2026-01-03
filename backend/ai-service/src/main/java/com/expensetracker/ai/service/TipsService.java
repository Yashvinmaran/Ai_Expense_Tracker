package com.expensetracker.ai.service;

import com.expensetracker.ai.model.Tip;
import com.expensetracker.ai.service.rules.TipRuleEngine;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class TipsService {

    public List<Tip> generateTips(Map<String, Double> categoryTotals) {
        return TipRuleEngine.generate(categoryTotals);
    }
}
