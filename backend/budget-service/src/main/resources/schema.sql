CREATE TABLE budgets (
                         id BIGINT PRIMARY KEY AUTO_INCREMENT,
                         user_id BIGINT NOT NULL,
                         year INT NOT NULL,
                         month INT NOT NULL,
                         monthly_limit DOUBLE NOT NULL,
                         used_amount DOUBLE DEFAULT 0,
                         usage_percentage DOUBLE DEFAULT 0,
                         alert_level VARCHAR(10)
);

CREATE TABLE alerts (
                        id BIGINT PRIMARY KEY AUTO_INCREMENT,
                        budget_id BIGINT,
                        message VARCHAR(255),
                        level VARCHAR(10)
);
