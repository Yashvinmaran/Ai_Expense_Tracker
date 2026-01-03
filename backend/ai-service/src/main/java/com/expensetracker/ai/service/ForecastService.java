package com.expensetracker.ai.service;

import com.expensetracker.ai.model.ForecastPoint;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class ForecastService {

    public List<ForecastPoint> forecast(double lastMonthTotal) {

        List<ForecastPoint> forecast = new ArrayList<>();

        for (int i = 1; i <= 6; i++) {
            forecast.add(new ForecastPoint(
                    LocalDate.now().plusMonths(i),
                    lastMonthTotal * (1 + i * 0.05)
            ));
        }

        return forecast;
    }
}
