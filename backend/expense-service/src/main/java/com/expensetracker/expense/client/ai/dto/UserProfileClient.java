package com.expensetracker.expense.client;

import com.expensetracker.expense.client.dto.UserProfileInfo;
import org.springframework.cloud.client.ServiceInstance;
import org.springframework.cloud.client.discovery.DiscoveryClient;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Component
public class UserProfileClient {

    private final DiscoveryClient discoveryClient;
    private final RestTemplate restTemplate = new RestTemplate();

    public UserProfileClient(DiscoveryClient discoveryClient) {
        this.discoveryClient = discoveryClient;
    }

    public UserProfileInfo getUserProfile(Long userId) {
        List<ServiceInstance> profileServiceInstances = discoveryClient.getInstances("profile-service");
        
        if (profileServiceInstances.isEmpty()) {
            throw new RuntimeException("Profile service not available");
        }
        
        String profileServiceUrl = profileServiceInstances.get(0).getUri().toString();
        String url = profileServiceUrl + "/api/profile/" + userId;
        return restTemplate.getForObject(url, UserProfileInfo.class);
    }
}
