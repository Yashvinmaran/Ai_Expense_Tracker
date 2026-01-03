package com.expensetracker.expense.client.ai;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.Map;


@FeignClient(name = "ai-service")
public interface AIServiceClient {

    @PostMapping("/ai/categorize")
    Map<String, Object> categorize(@RequestBody Map<String, String> request);

    @PostMapping("/ai/tips")
    Map<String, Object> tips(@RequestBody Map<String, Object> request);

    @PostMapping("/ai/forecast")
    Map<String, Object> forecast(@RequestBody Map<String, Object> request);
}
