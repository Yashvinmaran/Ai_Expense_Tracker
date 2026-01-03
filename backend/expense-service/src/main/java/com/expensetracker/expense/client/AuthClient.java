package com.expensetracker.expense.client;

import com.expensetracker.expense.dto.AuthUserInfo;
import org.springframework.cloud.client.ServiceInstance;
import org.springframework.cloud.client.discovery.DiscoveryClient;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Component
public class AuthClient {

    private final DiscoveryClient discoveryClient;
    private final RestTemplate restTemplate = new RestTemplate();

    public AuthClient(DiscoveryClient discoveryClient) {
        this.discoveryClient = discoveryClient;
    }

    public AuthUserInfo validateToken(String token) {
        List<ServiceInstance> authServiceInstances = discoveryClient.getInstances("auth-service");
        
        if (authServiceInstances.isEmpty()) {
            throw new RuntimeException("Auth service not available");
        }
        
        String authServiceUrl = authServiceInstances.get(0).getUri().toString();
        String url = authServiceUrl + "/api/auth/validate";

        return restTemplate.postForObject(url, token, AuthUserInfo.class);
    }
}
