CREATE TABLE ai_logs (
                         id BIGINT PRIMARY KEY AUTO_INCREMENT,
                         user_id BIGINT,
                         request_type VARCHAR(50),
                         input_payload JSON,
                         output_payload JSON,
                         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
