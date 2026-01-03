package com.expensetracker.budget.client;

import org.springframework.cloud.client.ServiceInstance;
import org.springframework.cloud.client.discovery.DiscoveryClient;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Component
public class ExpenseServiceClient {

    private final DiscoveryClient discoveryClient;
    private final RestTemplate restTemplate;

    public ExpenseServiceClient(DiscoveryClient discoveryClient, RestTemplate restTemplate) {
        this.discoveryClient = discoveryClient;
        this.restTemplate = restTemplate;
    }

    public Double getTotalExpense(Long userId, int year, int month) {
        List<ServiceInstance> expenseServiceInstances = discoveryClient.getInstances("expense-service");
        
        if (expenseServiceInstances.isEmpty()) {
            throw new RuntimeException("Expense service not available");
        }
        
        String expenseServiceUrl = expenseServiceInstances.get(0).getUri().toString();
        String url = expenseServiceUrl +
                "/api/expenses/report/total?year=" + year + "&month=" + month;

        return restTemplate.getForObject(url, Double.class);
    }
}
