package com.expensetracker.gateway.filter;

import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

@Component
@Order(-1)
public class GlobalErrorFilter implements GlobalFilter {

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        return chain.filter(exchange)
                .onErrorResume(throwable -> {
                    exchange.getResponse().setStatusCode(HttpStatus.INTERNAL_SERVER_ERROR);
                    exchange.getResponse().getHeaders().add("Content-Type", MediaType.APPLICATION_JSON_VALUE);
                    
                    String errorResponse = """
                        {
                            "timestamp": "%s",
                            "status": 500,
                            "error": "Internal Server Error",
                            "message": "An unexpected error occurred",
                            "path": "%s"
                        }
                        """.formatted(java.time.LocalDateTime.now(), exchange.getRequest().getURI().getPath());
                    
                    return exchange.getResponse().writeWith(
                        Mono.just(exchange.getResponse()
                            .bufferFactory()
                            .wrap(errorResponse.getBytes()))
                    );
                });
    }
}
