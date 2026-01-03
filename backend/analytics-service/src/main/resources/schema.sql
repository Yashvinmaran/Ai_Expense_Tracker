-- Analytics Service Database Schema

-- Create analytics table for storing aggregated data
CREATE TABLE IF NOT EXISTS analytics_data (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    date_recorded DATE NOT NULL,
    total_expense DECIMAL(15,2) DEFAULT 0.00,
    category_breakdown JSON,
    spending_trend JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_user_date (user_id, date_recorded)
);

-- Create indexes for better performance
CREATE INDEX idx_analytics_user_date ON analytics_data(user_id, date_recorded);
CREATE INDEX idx_analytics_date ON analytics_data(date_recorded);

-- Create spending insights table
CREATE TABLE IF NOT EXISTS spending_insights (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    insight_type VARCHAR(50) NOT NULL,
    insight_data JSON,
    priority INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create indexes for insights
CREATE INDEX idx_insights_user_id ON spending_insights(user_id);
CREATE INDEX idx_insights_type ON spending_insights(insight_type);
