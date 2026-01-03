package com.expensetracker.gateway.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.ReactiveAuthenticationManager;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.web.server.SecurityWebFilterChain;
import reactor.core.publisher.Mono;

/**
 * Security Configuration for API Gateway
 * 
 * Configures which endpoints are public (no authentication required)
 * and which require authentication.
 */
@Configuration
public class SecurityConfig {

    // Public endpoints that don't require authentication
    private static final String[] PUBLIC_PATHS = {
        "/auth/**",           // Authentication endpoints (login, register, etc.)
        "/health",            // Health check endpoints
        "/actuator/health",   // Actuator health endpoints
        "/api/auth/health",   // Auth service health
        "/api/profiles/health", // Profile service health
        "/api/expenses/health", // Expense service health
        "/api/budgets/health",  // Budget service health
        "/api/ai/health",       // AI service health
        "/api/analytics/health", // Analytics service health
        "/notifications/health", // Notification service health
        "/api-docs/**",        // OpenAPI documentation
        "/swagger-ui/**"       // Swagger UI
    };

    @Bean
    public SecurityWebFilterChain configureSecurityWebFilterChain(ServerHttpSecurity http) {
        return http
            .csrf(ServerHttpSecurity.CsrfSpec::disable)
            .authorizeExchange(exchanges -> exchanges
                .pathMatchers(PUBLIC_PATHS).permitAll()
                .anyExchange().authenticated()
            )
            .build();
    }

    @Bean
    public ReactiveAuthenticationManager reactiveAuthenticationManager() {
        return authentication -> Mono.just(authentication);
    }
}

