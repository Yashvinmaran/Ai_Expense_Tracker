#!/bin/bash

# ============================================================
# Local Development Startup Script for AI Expense Tracker
# Runs ALL services locally WITHOUT Docker
# Uses local MySQL (port 3306) and Redis (port 6379)
# ============================================================

set -e

echo "🚀 Starting AI Expense Tracker - Local Development (No Docker)"
echo "================================================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_step() {
    echo -e "${CYAN}📦 $1${NC}"
}

# Project root directory
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_ROOT"

# Service configurations
SERVICES="eureka-server:8761:eureka-server auth-service:9090:auth-service profile-service:9091:profile-service expense-service:9092:expense-service ai-service:9093:ai-service budget-service:9094:budget-service notification-service:9095:notification-service analytics-service:9097:analytics-service api-gateway:8080:api-gateway"

# PIDs for running services
EUREKA_PID=""
AUTH_PID=""
PROFILE_PID=""
EXPENSE_PID=""
AI_PID=""
BUDGET_PID=""
NOTIFICATION_PID=""
ANALYTICS_PID=""
GATEWAY_PID=""
FRONTEND_PID=""
PROXY_PID=""

# ============================================================
# Check and Start MySQL Locally
# ============================================================
start_mysql() {
    print_step "Step 1: Checking MySQL..."
    
    # Check if MySQL is running locally
    if mysql -h localhost -P 3306 -u root -pyashvin@12345 -e "SELECT 1" &>/dev/null; then
        print_status "MySQL is already running locally on port 3306"
        
        # Check if database exists
        if mysql -h localhost -P 3306 -u root -pyashvin@12345 -e "USE expense_db" &>/dev/null; then
            print_status "Database 'expense_db' already exists"
        else
            print_info "Creating database 'expense_db'..."
            mysql -h localhost -P 3306 -u root -pyashvin@12345 -e "CREATE DATABASE IF NOT EXISTS expense_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
            print_status "Database 'expense_db' created successfully"
            
            # Initialize schema
            print_info "Initializing database schema..."
            mysql -h localhost -P 3306 -u root -pyashvin@12345 expense_db < "$PROJECT_ROOT/database_schema.sql" 2>/dev/null || true
            print_status "Database schema initialized"
        fi
    else
        print_warning "MySQL is not running. Starting MySQL locally..."
        
        # Try to start MySQL using mysql.server (Homebrew)
        if command -v mysql.server &>/dev/null; then
            mysql.server start
            sleep 5
        elif command -v mysqld &>/dev/null; then
            print_info "Starting mysqld..."
            mysqld --user=root &
            sleep 5
        else
            print_error "MySQL is not installed or not running. Please start MySQL manually:"
            echo "  - If using Homebrew: brew services start mysql"
            echo "  - Or: mysql.server start"
            echo ""
            echo "Make sure MySQL is running on port 3306 with:"
            echo "  - User: root"
            echo "  - Password: yashvin@12345"
            echo "  - Database: expense_db"
            exit 1
        fi
        
        # Verify MySQL is running
        for i in $(seq 1 30); do
            if mysql -h localhost -P 3306 -u root -pyashvin@12345 -e "SELECT 1" &>/dev/null; then
                print_status "MySQL started successfully!"
                break
            fi
            sleep 1
        done
        
        # Create database
        print_info "Creating database 'expense_db'..."
        mysql -h localhost -P 3306 -u root -pyashvin@12345 -e "CREATE DATABASE IF NOT EXISTS expense_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
        print_status "Database 'expense_db' created"
        
        # Initialize schema
        print_info "Initializing database schema..."
        mysql -h localhost -P 3306 -u root -pyashvin@12345 expense_db < "$PROJECT_ROOT/database_schema.sql" 2>/dev/null || true
        print_status "Database schema initialized"
    fi
}

# ============================================================
# Check and Start Redis Locally
# ============================================================
start_redis() {
    print_step "Step 2: Checking Redis..."
    
    if redis-cli ping &>/dev/null; then
        print_status "Redis is already running locally on port 6379"
    else
        print_warning "Redis is not running. Starting Redis..."
        
        if command -v redis-server &>/dev/null; then
            redis-server --daemonize yes --appendonly yes
            sleep 2
            
            if redis-cli ping &>/dev/null; then
                print_status "Redis started successfully!"
            else
                print_error "Failed to start Redis. Please start Redis manually:"
                echo "  - If using Homebrew: brew services start redis"
                echo "  - Or: redis-server"
                exit 1
            fi
        else
            print_error "Redis is not installed. Please install Redis:"
            echo "  - If using Homebrew: brew install redis && brew services start redis"
            exit 1
        fi
    fi
}

# ============================================================
# Kill existing processes on service ports
# ============================================================
cleanup_ports() {
    print_step "Step 3: Cleaning up existing processes on service ports..."
    
    local ports="8761 8080 9090 9091 9092 9093 9094 9095 9097 3000"
    
    for port in $ports; do
        local pid=$(lsof -ti:$port 2>/dev/null || true)
        if [ -n "$pid" ]; then
            print_warning "Killing process on port $port (PID: $pid)"
            kill -9 $pid 2>/dev/null || true
            sleep 1
        fi
    done
    
    print_status "Port cleanup complete"
}

# ============================================================
# Build backend services
# ============================================================
build_services() {
    print_step "Step 4: Building backend services..."
    
    cd "$PROJECT_ROOT/backend"
    
    local services="eureka-server auth-service profile-service expense-service ai-service budget-service notification-service analytics-service api-gateway"
    
    for service in $services; do
        print_info "Building $service..."
        cd "$PROJECT_ROOT/backend/$service"
        
        if [ -f "pom.xml" ]; then
            mvn clean package -DskipTests -q 2>&1 | grep -E "(ERROR|BUILD SUCCESS|BUILD FAILURE)" || true
            
            # Accept any jar produced in target/, not just a specific name
            local produced_jar=$(ls target/*.jar 2>/dev/null | head -n 1 || true)
            if [ -z "$produced_jar" ]; then
                print_error "Failed to build $service (no jar found in target/)"
                exit 1
            fi
            
            print_status "$service built successfully (jar: $(basename "$produced_jar"))"
        else
            print_warning "No pom.xml found for $service"
        fi
    done
    
    print_status "All backend services built successfully"
}

# ============================================================
# Start a service in background
# ============================================================
start_service() {
    local name=$1
    local port=$2
    local dir=$3
    local pid_var=$4

    print_info "Starting $name on port $port..."

    cd "$PROJECT_ROOT/backend/$dir" || return 1

    # Prefer running an existing jar in target/ if present, otherwise use mvn
    local jar=$(ls target/*.jar 2>/dev/null | head -n 1 || true)
    if [ -n "$jar" ]; then
        print_info "Found jar for $name: $(basename "$jar") — starting via java -jar"
        nohup java -jar "$jar" --spring.profiles.active=local --server.port="$port" > "$PROJECT_ROOT/logs/${name}.log" 2>&1 &
    else
        print_info "No jar found for $name — falling back to mvn spring-boot:run"
        nohup mvn spring-boot:run \
            -Dspring-boot.run.profiles=local \
            -Dspring-boot.run.jvmArguments="-Dserver.port=$port" \
            > "$PROJECT_ROOT/logs/${name}.log" 2>&1 &
    fi

    local pid=$!

    # Set the PID variable
    eval "$pid_var=$pid"

    print_status "$name started (PID: $pid)"
}

# ============================================================
# Wait for service to be healthy
# ============================================================
wait_for_service() {
    local name=$1
    local port=$2
    local url=$3
    local max_attempts=${4:-60}
    local pid_var=$5
    
    print_info "Waiting for $name to be ready..."
    
    for i in $(seq 1 $max_attempts); do
        if curl -s -f "$url" | grep -q '"status":"UP"' 2>/dev/null; then
            print_status "$name is ready!"
            return 0
        fi
        
        # Check if process is still running
        if [ -n "$pid_var" ]; then
            local current_pid=$(eval echo \$$pid_var)
            if [ -n "$current_pid" ]; then
                if ! kill -0 $current_pid 2>/dev/null; then
                    print_error "$name process died unexpectedly. Check logs at: $PROJECT_ROOT/logs/${name}.log"
                    return 1
                fi
            fi
        fi
        
        sleep 2
    done
    
    print_warning "$name may still be starting (timeout reached)"
    return 1
}

# ============================================================
# Create logs directory
# ============================================================
setup_logs() {
    mkdir -p "$PROJECT_ROOT/logs"
}

# ============================================================
# Start all backend services
# ============================================================
start_backend_services() {
    print_step "Step 5: Starting backend services..."
    
    # Create logs directory
    setup_logs
    
    # Start Eureka Server first (required by all other services)
    start_service "eureka-server" 8761 "eureka-server" "EUREKA_PID"
    
    # Wait for Eureka to be ready
    wait_for_service "eureka-server" 8761 "http://localhost:8761/actuator/health" 60 "EUREKA_PID"
    
    # Start other services in order (with dependencies)
    start_service "auth-service" 9090 "auth-service" "AUTH_PID"
    wait_for_service "auth-service" 9090 "http://localhost:9090/actuator/health" 90 "AUTH_PID"
    
    start_service "profile-service" 9091 "profile-service" "PROFILE_PID"
    wait_for_service "profile-service" 9091 "http://localhost:9091/actuator/health" 90 "PROFILE_PID"
    
    start_service "expense-service" 9092 "expense-service" "EXPENSE_PID"
    wait_for_service "expense-service" 9092 "http://localhost:9092/actuator/health" 90 "EXPENSE_PID"
    
    start_service "ai-service" 9093 "ai-service" "AI_PID"
    wait_for_service "ai-service" 9093 "http://localhost:9093/actuator/health" 90 "AI_PID"
    
    start_service "budget-service" 9094 "budget-service" "BUDGET_PID"
    wait_for_service "budget-service" 9094 "http://localhost:9094/actuator/health" 90 "BUDGET_PID"
    
    start_service "notification-service" 9095 "notification-service" "NOTIFICATION_PID"
    wait_for_service "notification-service" 9095 "http://localhost:9095/actuator/health" 90 "NOTIFICATION_PID"
    
    start_service "analytics-service" 9097 "analytics-service" "ANALYTICS_PID"
    wait_for_service "analytics-service" 9097 "http://localhost:9097/actuator/health" 90 "ANALYTICS_PID"
    
    # Start API Gateway on 8081 (proxy will bind to 8080)
    start_service "api-gateway" 8081 "api-gateway" "GATEWAY_PID"
    wait_for_service "api-gateway" 8081 "http://localhost:8081/actuator/health" 90 "GATEWAY_PID"

    # Start Java CORS proxy that listens on 8080 and forwards to gateway:8081
    print_info "Starting local Java CORS proxy on port 8080 -> http://localhost:8081 ..."
    if ! command -v javac &>/dev/null || ! command -v java &>/dev/null; then
        print_error "javac/java not found. Please install JDK to run the Java CORS proxy."
        exit 1
    fi
    # Compile Java proxy (safe to recompile every run)
    javac "$PROJECT_ROOT/cors_proxy.java" -d "$PROJECT_ROOT" 2> "$PROJECT_ROOT/logs/cors_proxy.compile.log" || {
        print_error "Failed to compile Java CORS proxy. See logs: $PROJECT_ROOT/logs/cors_proxy.compile.log"
        exit 1
    }
    nohup java -cp "$PROJECT_ROOT" CorsProxy --target http://localhost:8081 --port 8080 > "$PROJECT_ROOT/logs/cors_proxy.log" 2>&1 &
    PROXY_PID=$!
    sleep 1

    # verify proxy is up
    for i in $(seq 1 10); do
        if curl -s -f "http://localhost:8080/actuator/health" &>/dev/null; then
            print_status "CORS proxy is ready (http://localhost:8080)"
            break
        fi
        sleep 1
    done
}

# ============================================================
# Verify all services registered in Eureka
# ============================================================
verify_eureka_registrations() {
    print_step "Step 6: Verifying service registrations in Eureka..."
    
    print_info "Registered services in Eureka:"
    echo ""
    
    curl -s "http://localhost:8761/eureka/apps" 2>/dev/null | grep -o '<name>[^<]*</name>' | sed 's/<name>//g' | sed 's/<\/name>//g' | sort || {
        print_warning "Could not fetch Eureka registrations"
    }
    
    echo ""
}

# ============================================================
# Start frontend
# ============================================================
start_frontend() {
    print_step "Step 7: Starting Frontend..."
    
    cd "$PROJECT_ROOT/frontend"
    
    # Check if node_modules exists
    if [ ! -d "node_modules" ]; then
        print_warning "Installing frontend dependencies..."
        npm install
    fi
    
    # Start frontend in background
    print_info "Starting Vite dev server on port 3000..."
    nohup npm run dev > "$PROJECT_ROOT/logs/frontend.log" 2>&1 &
    FRONTEND_PID=$!
    
    print_status "Frontend started (PID: $FRONTEND_PID)"
    
    # Wait for frontend to be ready
    for i in $(seq 1 30); do
        if curl -s -f "http://localhost:3000" &>/dev/null; then
            print_status "Frontend is ready!"
            return 0
        fi
        sleep 1
    done
    
    print_warning "Frontend may still be starting..."
}

# ============================================================
# Print summary and access URLs
# ============================================================
print_summary() {
    echo ""
    echo "================================================================"
    print_status "🎉 All services started successfully!"
    echo ""
    echo "📊 Eureka Dashboard:    http://localhost:8761"
    echo "🌐 Frontend:            http://localhost:3000"
    echo "🚪 API Gateway:          http://localhost:8080"
    echo ""
    echo "🔐 Auth Service:        http://localhost:9090"
    echo "👤 Profile Service:     http://localhost:9091"
    echo "💰 Expense Service:     http://localhost:9092"
    echo "🤖 AI Service:          http://localhost:9093"
    echo "📊 Budget Service:      http://localhost:9094"
    echo "🔔 Notification Service: http://localhost:9095"
    echo "📈 Analytics Service:   http://localhost:9097"
    echo ""
    echo "📝 Service Logs:        $PROJECT_ROOT/logs/"
    echo ""
    echo "🛑 To stop all services, run: $0 stop"
    echo "================================================================"
}

# ============================================================
# Stop all services
# ============================================================
stop_services() {
    echo ""
    echo "Stopping all services..."
    
    # Stop frontend
    if [ -n "$FRONTEND_PID" ]; then
        kill $FRONTEND_PID 2>/dev/null || true
        print_info "Frontend stopped"
    fi

    # Stop CORS proxy
    if [ -n "$PROXY_PID" ]; then
        kill $PROXY_PID 2>/dev/null || true
        print_info "CORS proxy stopped"
    fi
    
    # Stop backend services by port (in reverse order)
    local ports="8080 8081 9097 9095 9094 9093 9092 9091 9090 8761"
    
    for port in $ports; do
        local pid=$(lsof -ti:$port 2>/dev/null || true)
        if [ -n "$pid" ]; then
            kill -9 $pid 2>/dev/null || true
            print_info "Stopped process on port $port"
        fi
    done
    
    print_status "All services stopped"
}

# ============================================================
# Show service status
# ============================================================
show_status() {
    echo ""
    echo "Service Status:"
    echo "==============="
    
    # Check Eureka
    port=8761
    pid=$(lsof -ti:$port 2>/dev/null || true)
    if [ -n "$pid" ]; then
        echo -e "${GREEN}🟢 eureka-server${NC}: Port $port (PID: $pid)"
    else
        echo -e "${RED}🔴 eureka-server${NC}: Port $port (not running)"
    fi
    
    # Check Auth
    port=9090
    pid=$(lsof -ti:$port 2>/dev/null || true)
    if [ -n "$pid" ]; then
        echo -e "${GREEN}🟢 auth-service${NC}: Port $port (PID: $pid)"
    else
        echo -e "${RED}🔴 auth-service${NC}: Port $port (not running)"
    fi
    
    # Check Profile
    port=9091
    pid=$(lsof -ti:$port 2>/dev/null || true)
    if [ -n "$pid" ]; then
        echo -e "${GREEN}🟢 profile-service${NC}: Port $port (PID: $pid)"
    else
        echo -e "${RED}🔴 profile-service${NC}: Port $port (not running)"
    fi
    
    # Check Expense
    port=9092
    pid=$(lsof -ti:$port 2>/dev/null || true)
    if [ -n "$pid" ]; then
        echo -e "${GREEN}🟢 expense-service${NC}: Port $port (PID: $pid)"
    else
        echo -e "${RED}🔴 expense-service${NC}: Port $port (not running)"
    fi
    
    # Check AI
    port=9093
    pid=$(lsof -ti:$port 2>/dev/null || true)
    if [ -n "$pid" ]; then
        echo -e "${GREEN}🟢 ai-service${NC}: Port $port (PID: $pid)"
    else
        echo -e "${RED}🔴 ai-service${NC}: Port $port (not running)"
    fi
    
    # Check Budget
    port=9094
    pid=$(lsof -ti:$port 2>/dev/null || true)
    if [ -n "$pid" ]; then
        echo -e "${GREEN}🟢 budget-service${NC}: Port $port (PID: $pid)"
    else
        echo -e "${RED}🔴 budget-service${NC}: Port $port (not running)"
    fi
    
    # Check Notification
    port=9095
    pid=$(lsof -ti:$port 2>/dev/null || true)
    if [ -n "$pid" ]; then
        echo -e "${GREEN}🟢 notification-service${NC}: Port $port (PID: $pid)"
    else
        echo -e "${RED}🔴 notification-service${NC}: Port $port (not running)"
    fi
    
    # Check Analytics
    port=9097
    pid=$(lsof -ti:$port 2>/dev/null || true)
    if [ -n "$pid" ]; then
        echo -e "${GREEN}🟢 analytics-service${NC}: Port $port (PID: $pid)"
    else
        echo -e "${RED}🔴 analytics-service${NC}: Port $port (not running)"
    fi
    
    # Check Gateway
    port=8080
    pid=$(lsof -ti:$port 2>/dev/null || true)
    if [ -n "$pid" ]; then
        echo -e "${GREEN}🟢 api-gateway${NC}: Port $port (PID: $pid)"
    else
        echo -e "${RED}🔴 api-gateway${NC}: Port $port (not running)"
    fi
    
    # Check Redis
    if redis-cli ping &>/dev/null; then
        echo -e "${GREEN}🟢 Redis${NC}: Port 6379 (running)"
    else
        echo -e "${RED}🔴 Redis${NC}: Port 6379 (not running)"
    fi
    
    # Check MySQL
    if mysql -h localhost -P 3306 -u root -pyashvin@12345 -e "SELECT 1" &>/dev/null; then
        echo -e "${GREEN}🟢 MySQL${NC}: Port 3306 (running)"
    else
        echo -e "${RED}🔴 MySQL${NC}: Port 3306 (not running)"
    fi
    
    # Check Frontend
    port=3000
    pid=$(lsof -ti:$port 2>/dev/null || true)
    if [ -n "$pid" ]; then
        echo -e "${GREEN}🟢 Frontend${NC}: Port $port (PID: $pid)"
    else
        echo -e "${RED}🔴 Frontend${NC}: Port $port (not running)"
    fi
}

# ============================================================
# Show logs for a service
# ============================================================
show_logs() {
    local service=$1
    
    if [ -z "$service" ]; then
        echo "Usage: $0 logs <service_name>"
        echo ""
        echo "Available services:"
        echo "  - eureka-server"
        echo "  - auth-service"
        echo "  - profile-service"
        echo "  - expense-service"
        echo "  - ai-service"
        echo "  - budget-service"
        echo "  - notification-service"
        echo "  - analytics-service"
        echo "  - api-gateway"
        echo "  - frontend"
        exit 1
    fi
    
    if [ -f "$PROJECT_ROOT/logs/${service}.log" ]; then
        tail -f "$PROJECT_ROOT/logs/${service}.log"
    else
        echo "Log file not found: $PROJECT_ROOT/logs/${service}.log"
        exit 1
    fi
}

# ============================================================
# Main function
# ============================================================
main() {
    local command=${1:-"start"}
    
    case "$command" in
        start)
            echo ""
            print_info "Starting AI Expense Tracker (Local Development Mode)"
            echo ""
            
            # Check prerequisites
            if ! command -v mvn &>/dev/null; then
                print_error "Maven is not installed. Please install Maven first."
                exit 1
            fi
            
            if ! command -v node &>/dev/null; then
                print_error "Node.js is not installed. Please install Node.js first."
                exit 1
            fi
            
            # Start infrastructure
            start_mysql
            start_redis
            cleanup_ports
            
            # Build services
            build_services
            
            # Start backend
            start_backend_services
            
            # Verify Eureka registrations
            verify_eureka_registrations
            
            # Start frontend
            start_frontend
            
            # Print summary
            print_summary
            ;;
            
        stop)
            stop_services
            ;;
            
        restart)
            $0 stop
            sleep 3
            $0 start
            ;;
            
        status)
            show_status
            ;;
            
        logs)
            show_logs "$2"
            ;;
            
        help|--help|-h)
            echo "Usage: $0 <command>"
            echo ""
            echo "Commands:"
            echo "  start   - Start all services (default)"
            echo "  stop    - Stop all services"
            echo "  restart - Restart all services"
            echo "  status  - Show service status"
            echo "  logs    - Show logs for a service"
            echo ""
            echo "Examples:"
            echo "  $0 start           # Start all services"
            echo "  $0 stop            # Stop all services"
            echo "  $0 logs backend   # Show backend logs"
            echo "  $0 status          # Check service status"
            ;;
            
        *)
            print_error "Unknown command: $command"
            echo "Use '$0 help' for usage information"
            exit 1
            ;;
    esac
}

# Run main function with all arguments
main "$@"

