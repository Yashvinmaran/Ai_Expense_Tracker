
FROM maven:3.9.6-eclipse-temurin-17 AS build
WORKDIR /app

# Copy Maven files first for better layer caching
COPY pom.xml .
COPY settings.xml .

# Download dependencies (this layer will be cached)
RUN mvn dependency:go-offline -B -s settings.xml

# Copy source code
COPY src ./src

# Build application
RUN mvn clean package -DskipTests -B

FROM eclipse-temurin:17-jdk
WORKDIR /app

# Create non-root user for security
RUN addgroup --system spring && adduser --system spring --ingroup spring
USER spring:spring

COPY --from=build /app/target/*.jar app.jar
RUN mkdir -p /app/uploads

EXPOSE 9091
HEALTHCHECK --interval=30s --timeout=3s --start-period=60s --retries=3 \
    CMD curl -f http://localhost:9091/actuator/health || exit 1

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
