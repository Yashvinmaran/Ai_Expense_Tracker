#!/bin/bash

# Eureka Service Discovery Fix - Startup Script
# This script ensures proper startup sequence and validation

set -e

echo "🚀 Starting AI Expense Tracker with Eureka Service Discovery Fix..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to check if a service is healthy
check_service_health() {
    local service_name=$1
    local url=$2
    local max_attempts=30
    local attempt=1

    echo -e "${YELLOW}Checking $service_name health...${NC}"
    
    while [ $attempt -le $max_attempts ]; do
        if curl -f -s "$url" > /dev/null 2>&1; then
            echo -e "${GREEN}✅ $service_name is healthy${NC}"
            return 0
        fi
        
        echo "Attempt $attempt/$max_attempts - $service_name not ready yet..."
        sleep 5
        attempt=$((attempt + 1))
    done
    
    echo -e "${RED}❌ $service_name failed to become healthy${NC}"
    return 1
}

# Function to check Eureka registration
check_eureka_registration() {
    local service_name=$1
    local max_attempts=20
    local attempt=1

    echo -e "${YELLOW}Checking $service_name registration with Eureka...${NC}"
    
    while [ $attempt -le $max_attempts ]; do
        if curl -s "http://localhost:8761/eureka/apps" | grep -q "$service_name"; then
            echo -e "${GREEN}✅ $service_name is registered with Eureka${NC}"
            return 0
        fi
        
        echo "Attempt $attempt/$max_attempts - $service_name not registered yet..."
        sleep 10
        attempt=$((attempt + 1))
    done
    
    echo -e "${RED}❌ $service_name failed to register with Eureka${NC}"
    return 1
}

# Clean up any existing containers
echo -e "${YELLOW}Cleaning up existing containers...${NC}"
docker-compose down -v --remove-orphans

# Build all services
echo -e "${YELLOW}Building all services...${NC}"
docker-compose build --no-cache

# Start infrastructure services first
echo -e "${YELLOW}Starting infrastructure services (MySQL, Redis, Eureka)...${NC}"
docker-compose up -d mysql redis eureka-server

# Wait for MySQL to be ready
echo -e "${YELLOW}Waiting for MySQL to be ready...${NC}"
check_service_health "MySQL" "http://localhost:3307"

# Wait for Redis to be ready
echo -e "${YELLOW}Waiting for Redis to be ready...${NC}"
check_service_health "Redis" "http://localhost:6379"

# Wait for Eureka Server to be ready
echo -e "${YELLOW}Waiting for Eureka Server to be ready...${NC}"
check_service_health "Eureka Server" "http://localhost:8761/actuator/health"

# Start application services
echo -e "${YELLOW}Starting application services...${NC}"
docker-compose up -d auth-service profile-service expense-service budget-service ai-service notification-service analytics-service

# Start API Gateway and Frontend
echo -e "${YELLOW}Starting API Gateway and Frontend...${NC}"
docker-compose up -d api-gateway frontend

# Validate service registrations
echo -e "${YELLOW}Validating Eureka service registrations...${NC}"
sleep 30  # Give services time to start registering

services=("AUTH-SERVICE" "PROFILE-SERVICE" "EXPENSE-SERVICE" "BUDGET-SERVICE" "AI-SERVICE" "NOTIFICATION-SERVICE" "ANALYTICS-SERVICE" "API-GATEWAY")

for service in "${services[@]}"; do
    check_eureka_registration "$service"
done

# Final validation
echo -e "${YELLOW}Performing final validation...${NC}"

# Check API Gateway health
check_service_health "API Gateway" "http://localhost:8080/actuator/health"

# Check Frontend availability
check_service_health "Frontend" "http://localhost:3000"

echo -e "${GREEN}🎉 All services started successfully!${NC}"
echo -e "${GREEN}📊 Eureka Dashboard: http://localhost:8761${NC}"
echo -e "${GREEN}🌐 Frontend: http://localhost:3000${NC}"
echo -e "${GREEN}🚪 API Gateway: http://localhost:8080${NC}"

# Show current service registrations
echo -e "${YELLOW}Current Eureka registrations:${NC}"
curl -s "http://localhost:8761/eureka/apps" | grep -o '<application><name>[^<]*</name>' | sed 's/<application><name>//g' | sed 's/<\/name>//g' | sort

echo -e "${GREEN}✅ Startup complete!${NC}"
