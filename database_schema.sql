# USE expense_db;
#
# -- Users table (Auth Service)
# CREATE TABLE IF NOT EXISTS users (
#     id BIGINT AUTO_INCREMENT PRIMARY KEY,
#     username VARCHAR(50) UNIQUE NOT NULL,
#     email VARCHAR(255) UNIQUE NOT NULL,
#     password VARCHAR(100) NOT NULL,
#     first_name VARCHAR(100) NOT NULL,
#     last_name VARCHAR(100) NOT NULL,
#     role ENUM('USER', 'ADMIN') DEFAULT 'USER',
#     enabled BOOLEAN DEFAULT TRUE,
#     account_non_expired BOOLEAN DEFAULT TRUE,
#     account_non_locked BOOLEAN DEFAULT TRUE,
#     credentials_non_expired BOOLEAN DEFAULT TRUE,
#     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
#     updated_at DATETIME DEFAULT NULL,
#     last_login DATETIME DEFAULT NULL,
#     INDEX idx_username (username),
#     INDEX idx_email (email)
# );
#
# -- Profiles table (Profile Service)
# CREATE TABLE IF NOT EXISTS profiles (
#     id BIGINT AUTO_INCREMENT PRIMARY KEY,
#     user_id BIGINT NOT NULL UNIQUE,
#     avatar_url VARCHAR(500) DEFAULT NULL,
#     phone VARCHAR(20) DEFAULT NULL,
#     date_of_birth DATE DEFAULT NULL,
#     address TEXT DEFAULT NULL,
#     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
#     updated_at DATETIME DEFAULT NULL,
#     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
#     INDEX idx_user_id (user_id)
# );
#
# -- Categories table (Expense Service)
# CREATE TABLE IF NOT EXISTS categories (
#     id BIGINT AUTO_INCREMENT PRIMARY KEY,
#     user_id BIGINT NOT NULL,
#     name VARCHAR(100) NOT NULL,
#     color VARCHAR(255) DEFAULT NULL,
#     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
#     updated_at DATETIME DEFAULT NULL,
#     UNIQUE KEY unique_user_category (user_id, name),
#     INDEX idx_user_id (user_id)
# );
#
# -- Wallets table (Expense Service)
# CREATE TABLE IF NOT EXISTS wallets (
#     id BIGINT AUTO_INCREMENT PRIMARY KEY,
#     user_id BIGINT NOT NULL,
#     name VARCHAR(100) NOT NULL,
#     type ENUM('CASH', 'CARD', 'BANK', 'DIGITAL') DEFAULT 'CARD',
#     balance DECIMAL(12,2) DEFAULT 0.00,
#     currency VARCHAR(3) DEFAULT 'USD',
#     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
#     updated_at DATETIME DEFAULT NULL,
#     UNIQUE KEY unique_user_wallet (user_id, name),
#     INDEX idx_user_id (user_id),
#     INDEX idx_type (type)
# );
#
# -- Expenses table (Expense Service)
# CREATE TABLE IF NOT EXISTS expenses (
#     id BIGINT AUTO_INCREMENT PRIMARY KEY,
#     user_id BIGINT NOT NULL,
#     title VARCHAR(255) NOT NULL,
#     note TEXT DEFAULT NULL,
#     amount DECIMAL(12,2) NOT NULL,
#     expense_date DATETIME NOT NULL,
#     category_id BIGINT DEFAULT NULL,
#     wallet_id BIGINT DEFAULT NULL,
#     currency VARCHAR(3) DEFAULT 'USD',
#     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
#     updated_at DATETIME DEFAULT NULL,
#     FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
#     FOREIGN KEY (wallet_id) REFERENCES wallets(id) ON DELETE SET NULL,
#     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
#     INDEX idx_expense_date (expense_date),
#     INDEX idx_expense_amount (amount),
#     INDEX idx_user_date (user_id, expense_date),
#     INDEX idx_category (category_id)
# );
#
# -- Budgets table (Budget Service)
# CREATE TABLE IF NOT EXISTS budgets (
#     id BIGINT AUTO_INCREMENT PRIMARY KEY,
#     user_id BIGINT NOT NULL,
#     year INT NOT NULL,
#     month INT NOT NULL,
#     monthly_limit DECIMAL(12,2) NOT NULL,
#     used_amount DECIMAL(12,2) DEFAULT 0.00,
#     usage_percentage DECIMAL(5,2) DEFAULT 0.00,
#     alert_level ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL') DEFAULT 'LOW',
#     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
#     updated_at DATETIME DEFAULT NULL,
#     UNIQUE KEY unique_user_month (user_id, year, month),
#     INDEX idx_user_id (user_id),
#     INDEX idx_year_month (year, month)
# );
#
# -- Alerts table (Budget Service)
# CREATE TABLE IF NOT EXISTS alerts (
#     id BIGINT AUTO_INCREMENT PRIMARY KEY,
#     user_id BIGINT NOT NULL,
#     budget_id BIGINT NOT NULL,
#     alert_type ENUM('BUDGET_EXCEEDED', 'THRESHOLD_REACHED', 'UNUSUAL_SPENDING') NOT NULL,
#     message TEXT NOT NULL,
#     is_read BOOLEAN DEFAULT FALSE,
#     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
#     FOREIGN KEY (budget_id) REFERENCES budgets(id) ON DELETE CASCADE,
#     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
#     INDEX idx_user_id (user_id),
#     INDEX idx_budget_id (budget_id),
#     INDEX idx_is_read (is_read)
# );
#
# -- Analytics Data table (Analytics Service)
# CREATE TABLE IF NOT EXISTS analytics_data (
#     id BIGINT AUTO_INCREMENT PRIMARY KEY,
#     user_id BIGINT NOT NULL,
#     data_type ENUM('DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY') NOT NULL,
#     period_start DATETIME NOT NULL,
#     period_end DATETIME NOT NULL,
#     total_expenses DECIMAL(12,2) DEFAULT 0.00,
#     total_income DECIMAL(12,2) DEFAULT 0.00,
#     category_breakdown JSON DEFAULT NULL,
#     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
#     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
#     INDEX idx_user_id (user_id),
#     INDEX idx_data_type (data_type),
#     INDEX idx_period (period_start, period_end)
# );
#
# -- Notifications table (Notification Service)
# CREATE TABLE IF NOT EXISTS notifications (
#     id BIGINT AUTO_INCREMENT PRIMARY KEY,
#     user_id BIGINT NOT NULL,
#     type ENUM('BUDGET_ALERT', 'EXPENSE_REMINDER', 'SYSTEM', 'AI_TIP') NOT NULL,
#     title VARCHAR(255) NOT NULL,
#     message TEXT NOT NULL,
#     data JSON DEFAULT NULL,
#     is_read BOOLEAN DEFAULT FALSE,
#     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
#     read_at DATETIME DEFAULT NULL,
#     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
#     INDEX idx_user_id (user_id),
#     INDEX idx_type (type),
#     INDEX idx_is_read (is_read),
#     INDEX idx_created_at (created_at)
# );
#
# -- Notification Preferences table (Notification Service)
# CREATE TABLE IF NOT EXISTS notification_preferences (
#     id BIGINT AUTO_INCREMENT PRIMARY KEY,
#     user_id BIGINT NOT NULL UNIQUE,
#     email_enabled BOOLEAN DEFAULT TRUE,
#     push_enabled BOOLEAN DEFAULT TRUE,
#     budget_alerts_enabled BOOLEAN DEFAULT TRUE,
#     expense_reminders_enabled BOOLEAN DEFAULT FALSE,
#     ai_tips_enabled BOOLEAN DEFAULT TRUE,
#     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
#     updated_at DATETIME DEFAULT NULL,
#     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
#     INDEX idx_user_id (user_id)
# );
#
# -- AI Logs table (AI Service)
# CREATE TABLE IF NOT EXISTS ai_logs (
#     id BIGINT AUTO_INCREMENT PRIMARY KEY,
#     user_id BIGINT NOT NULL,
#     request_type ENUM('EXPENSE_ANALYSIS', 'BUDGET_RECOMMENDATION', 'SPENDING_PATTERN', 'AI_TIP') NOT NULL,
#     input_data JSON NOT NULL,
#     output_data JSON NOT NULL,
#     processing_time_ms INT DEFAULT NULL,
#     created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
#     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
#     INDEX idx_user_id (user_id),
#     INDEX idx_request_type (request_type),
#     INDEX idx_created_at (created_at)
# );
#
# -- Insert default categories for new users
# DELIMITER //
# CREATE PROCEDURE CreateDefaultCategories(IN user_id_param BIGINT)
# BEGIN
#     DECLARE done INT DEFAULT FALSE;
#     DECLARE category_name VARCHAR(100);
#     DECLARE cur CURSOR FOR
#         SELECT name FROM (
#             SELECT 'Food & Dining' as name
#             UNION SELECT 'Transportation'
#             UNION SELECT 'Shopping'
#             UNION SELECT 'Entertainment'
#             UNION SELECT 'Bills & Utilities'
#             UNION SELECT 'Healthcare'
#             UNION SELECT 'Education'
#             UNION SELECT 'Travel'
#             UNION SELECT 'Personal Care'
#             UNION SELECT 'Gifts & Donations'
#             UNION SELECT 'Other'
#         ) AS default_categories;
#     DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;
#
#     OPEN cur;
#
#     read_loop: LOOP
#         FETCH cur INTO category_name;
#         IF done THEN
#             LEAVE read_loop;
#         END IF;
#
#         INSERT INTO categories (user_id, name, color)
#         VALUES (user_id_param, category_name,
#             CASE category_name
#                 WHEN 'Food & Dining' THEN '#FF6B6B'
#                 WHEN 'Transportation' THEN '#4ECDC4'
#                 WHEN 'Shopping' THEN '#45B7D1'
#                 WHEN 'Entertainment' THEN '#96CEB4'
#                 WHEN 'Bills & Utilities' THEN '#FFEAA7'
#                 WHEN 'Healthcare' THEN '#DDA0DD'
#                 WHEN 'Education' THEN '#98D8C8'
#                 WHEN 'Travel' THEN '#F7DC6F'
#                 WHEN 'Personal Care' THEN '#BB8FCE'
#                 WHEN 'Gifts & Donations' THEN '#85C1E9'
#                 ELSE '#D5DBDB'
#             END);
#     END LOOP;
#
#     CLOSE cur;
# END //
# DELIMITER ;
#
# -- Create default wallet for new users
# DELIMITER //
# CREATE PROCEDURE CreateDefaultWallet(IN user_id_param BIGINT)
# BEGIN
#     INSERT INTO wallets (user_id, name, type, balance, currency)
#     VALUES (user_id_param, 'Main Wallet', 'CARD', 0.00, 'USD');
# END //
# DELIMITER ;
#
# -- Create default budget for new users
# DELIMITER //
# CREATE PROCEDURE CreateDefaultBudget(IN user_id_param BIGINT)
# BEGIN
#     DECLARE current_year INT DEFAULT YEAR(CURDATE());
#     DECLARE current_month INT DEFAULT MONTH(CURDATE());
#
#     INSERT INTO budgets (user_id, year, month, monthly_limit, used_amount, usage_percentage, alert_level)
#     VALUES (user_id_param, current_year, current_month, 1000.00, 0.00, 0.00, 'LOW');
# END //
# DELIMITER ;
#
# -- Create default notification preferences for new users
# DELIMITER //
# CREATE PROCEDURE CreateDefaultNotificationPreferences(IN user_id_param BIGINT)
# BEGIN
#     INSERT INTO notification_preferences (user_id)
#     VALUES (user_id_param);
# END //
# DELIMITER ;
#
# -- Create default profile for new users
# DELIMITER //
# CREATE PROCEDURE CreateDefaultProfile(IN user_id_param BIGINT)
# BEGIN
#     INSERT INTO profiles (user_id)
#     VALUES (user_id_param);
# END //
# DELIMITER ;
#
# -- Trigger to automatically create user resources after user registration
# DELIMITER //
# CREATE TRIGGER after_user_insert
# AFTER INSERT ON users
# FOR EACH ROW
# BEGIN
#     CALL CreateDefaultCategories(NEW.id);
#     CALL CreateDefaultWallet(NEW.id);
#     CALL CreateDefaultBudget(NEW.id);
#     CALL CreateDefaultNotificationPreferences(NEW.id);
#     CALL CreateDefaultProfile(NEW.id);
# END //
# DELIMITER ;
#
# -- Insert sample data for testing
# INSERT INTO users (username, email, password, first_name, last_name) VALUES
# ('demo_user', 'demo@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Demo', 'User'),
# ('test_user', 'test@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Test', 'User');
#
# COMMIT;
