
package com.expensetracker.gateway.filter;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import javax.crypto.SecretKey;
import java.util.Date;

@Component
public class AuthenticationFilter extends AbstractGatewayFilterFactory<AuthenticationFilter.Config> {

    @Value("${jwt.secret}")
    private String jwtSecret;

    public static class Config {
        // Configuration properties if needed in the future
    }

    public AuthenticationFilter() {
        super(Config.class);
    }

    @Override
    public GatewayFilter apply(Config config) {
        return (exchange, chain) -> {
            String path = exchange.getRequest().getURI().getPath();

            // Allow auth APIs (login, register, etc.) without authentication
            if (path.startsWith("/api/auth/login") || 
                path.startsWith("/api/auth/register") || 
                path.startsWith("/api/auth/forgot-password") ||
                path.startsWith("/api/auth/reset-password") ||
                path.startsWith("/api/auth/validate") ||
                path.startsWith("/api/auth/refresh")) {
                return chain.filter(exchange);
            }

            // Allow all health check endpoints (both /health and /actuator/health paths)
            // These are used by frontend for service health monitoring
            if (path.endsWith("/health") || 
                path.startsWith("/gateway/actuator") ||
                path.startsWith("/actuator/health")) {
                return chain.filter(exchange);
            }

            HttpHeaders headers = exchange.getRequest().getHeaders();

            // Check for Authorization header
            if (!headers.containsKey(HttpHeaders.AUTHORIZATION)) {
                return unauthorized(exchange);
            }

            String authHeader = headers.getFirst(HttpHeaders.AUTHORIZATION);
            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                return unauthorized(exchange);
            }

            String token = authHeader.replace("Bearer ", "");
            
            // Validate JWT token
            try {
                SecretKey key = Keys.hmacShaKeyFor(jwtSecret.getBytes());
                Jws<Claims> claimsJws = Jwts.parserBuilder()
                        .setSigningKey(key)
                        .build()
                        .parseClaimsJws(token);
                Claims claims = claimsJws.getBody();

                // Extract user information
                String email = claims.getSubject();
                Date expiration = claims.getExpiration();
                
                // Check if token is expired
                if (expiration != null && expiration.before(new Date())) {
                    return unauthorized(exchange);
                }

                Long userId = extractUserIdFromEmail(email);
                
                if (userId == null) {
                    return unauthorized(exchange);
                }

                // Add X-USER-ID header for downstream services
                ServerWebExchange modifiedExchange = exchange.mutate()
                        .request(exchange.getRequest().mutate()
                                .header("X-USER-ID", userId.toString())
                                .build())
                        .build();

                return chain.filter(modifiedExchange);
                
            } catch (JwtException | IllegalArgumentException e) {
                return unauthorized(exchange);
            }
        };
    }

    private Long extractUserIdFromEmail(String email) {
       
        try {
            if (email.contains("@")) {
                // For demo purposes, generate a deterministic ID from email
                return Math.abs(email.hashCode()) % 10000L + 1;
            }
            return null;
        } catch (Exception e) {
            return null;
        }
    }

    private Mono<Void> unauthorized(ServerWebExchange exchange) {
        exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
        exchange.getResponse().getHeaders().add("WWW-Authenticate", "Bearer realm=\"expense-tracker\"");
        return exchange.getResponse().setComplete();
    }
}
