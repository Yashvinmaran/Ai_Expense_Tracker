package com.expensetracker.ai.controller;

import com.expensetracker.ai.dto.*;
import com.expensetracker.ai.dto.TipsResponse;
import com.expensetracker.ai.model.CategoryPrediction;
import com.expensetracker.ai.model.ForecastPoint;
import com.expensetracker.ai.model.Tip;
import com.expensetracker.ai.service.CategorizationService;
import com.expensetracker.ai.service.ForecastService;
import com.expensetracker.ai.service.TipsService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/ai")
public class AiController {

    private final CategorizationService categorizationService;
    private final TipsService tipsService;
    private final ForecastService forecastService;

    public AiController(CategorizationService categorizationService,
                        TipsService tipsService,
                        ForecastService forecastService) {
        this.categorizationService = categorizationService;
        this.tipsService = tipsService;
        this.forecastService = forecastService;
    }

    // ➤ Health Check
    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("AI Service is running");
    }

    /**
     * Auto Categorization API
     */
    @PostMapping("/categorize")
    public ResponseEntity<CategorizationResponse> categorize(
            @Valid @RequestBody CategorizationRequest request) {

        CategoryPrediction prediction =
                categorizationService.categorize(request.getDescription());

        return ResponseEntity.ok(
                new CategorizationResponse(
                        prediction.getCategory(),
                        prediction.getConfidence()
                )
        );
    }

  
    @PostMapping("/tips")
    public ResponseEntity<TipsResponse> generateTips(
            @Valid @RequestBody TipRequest request) {

        List<Tip> tips =
                tipsService.generateTips(request.getCategoryTotals());

        List<TipsResponse.TipItem> items = tips.stream()
                .map(t -> new TipsResponse.TipItem(
                        t.getMessage(),
                        t.getEmoji(),
                        t.getPriority()
                ))
                .collect(Collectors.toList());

        return ResponseEntity.ok(new TipsResponse(items));
    }

    /**
     * Forecast API
     */
    @PostMapping("/forecast")
    public ResponseEntity<ForecastResponse> forecast(
            @Valid @RequestBody ForecastRequest request) {

        List<ForecastPoint> points =
                forecastService.forecast(request.getLastMonthTotal());

        List<ForecastResponse.Point> response = points.stream()
                .map(p -> new ForecastResponse.Point(
                        p.getDate(),
                        p.getAmount()
                ))
                .collect(Collectors.toList());

        return ResponseEntity.ok(new ForecastResponse(response));
    }
}
