CREATE TABLE IF NOT EXISTS consent_events (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  visitor_id CHAR(36) NOT NULL,
  action ENUM('save', 'withdraw') NOT NULL,
  analytics BOOLEAN NOT NULL,
  marketing BOOLEAN NOT NULL,
  policy_version VARCHAR(20) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX (visitor_id)
);
