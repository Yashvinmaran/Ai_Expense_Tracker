package com.expensetracker.gateway.config;

import com.expensetracker.gateway.filter.AuthenticationFilter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayConfig {

    private final AuthenticationFilter authenticationFilter;

    @Autowired
    public GatewayConfig(AuthenticationFilter authenticationFilter) {
        this.authenticationFilter = authenticationFilter;
    }

    @Bean
    public RouteLocator customRoutes(RouteLocatorBuilder builder) {
        return builder.routes()

                // ============================================================
                // HEALTH CHECK ENDPOINTS (No Authentication Required)
                // Must come BEFORE authenticated routes to ensure they match first)
                // ============================================================
                
                // Auth Service Health
                .route("auth-health", r -> r.path("/api/auth/health")
                        .uri("lb://auth-service"))

                // Profile Service Health
                .route("profile-health", r -> r.path("/api/profiles/health")
                        .uri("lb://profile-service"))

                // Expense Service Health
                .route("expense-health", r -> r.path("/api/expenses/health")
                        .uri("lb://expense-service"))

                // Budget Service Health
                .route("budget-health", r -> r.path("/api/budgets/health")
                        .uri("lb://budget-service"))

                // AI Service Health
                .route("ai-health", r -> r.path("/api/ai/health")
                        .uri("lb://ai-service"))

                // Analytics Service Health
                .route("analytics-health", r -> r.path("/api/analytics/health")
                        .uri("lb://analytics-service"))

                // Notification Service Health
                .route("notification-health", r -> r.path("/notifications/health")
                        .uri("lb://notification-service"))

                // ============================================================
                // AUTHENTICATION SERVICE
                // ============================================================
                .route("auth-service", r -> r.path("/api/auth/**")
                        .filters(f -> f.filter(authenticationFilter.apply((AuthenticationFilter.Config) null)))
                        .uri("lb://auth-service"))

                // ============================================================
                // PROFILE SERVICE
                // ============================================================
                .route("profile-service", r -> r.path("/api/profiles/**")
                        .filters(f -> f.filter(authenticationFilter.apply((AuthenticationFilter.Config) null)))
                        .uri("lb://profile-service"))

                // ============================================================
                // EXPENSE SERVICE
                // ============================================================
                .route("expense-service", r -> r.path("/api/expenses/**")
                        .filters(f -> f.filter(authenticationFilter.apply((AuthenticationFilter.Config) null)))
                        .uri("lb://expense-service"))

                // ============================================================
                // BUDGET SERVICE
                // ============================================================
                .route("budget-service", r -> r.path("/api/budgets/**")
                        .filters(f -> f.filter(authenticationFilter.apply((AuthenticationFilter.Config) null)))
                        .uri("lb://budget-service"))

                // ============================================================
                // AI SERVICE
                // ============================================================
                .route("ai-service", r -> r.path("/api/ai/**")
                        .filters(f -> f.filter(authenticationFilter.apply((AuthenticationFilter.Config) null)))
                        .uri("lb://ai-service"))

                // ============================================================
                // ANALYTICS SERVICE
                // ============================================================
                .route("analytics-service", r -> r.path("/api/analytics/**")
                        .filters(f -> f.filter(authenticationFilter.apply((AuthenticationFilter.Config) null)))
                        .uri("lb://analytics-service"))

                // ============================================================
                // NOTIFICATION SERVICE
                // ============================================================
                .route("notification-service", r -> r.path("/notifications/**")
                        .filters(f -> f.filter(authenticationFilter.apply((AuthenticationFilter.Config) null)))
                        .uri("lb://notification-service"))

                .build();
    }
}

