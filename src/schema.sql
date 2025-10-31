-- ============================================================================
-- Organization Management System - MySQL Database Schema
-- ============================================================================
-- Version: 1.0
-- Engine: InnoDB
-- Charset: utf8mb4
-- Collation: utf8mb4_unicode_ci
-- MySQL Version: 8.0+
-- ============================================================================

-- Drop existing tables (in reverse dependency order)
DROP TABLE IF EXISTS audit_logs;
DROP TABLE IF EXISTS imports;
DROP TABLE IF EXISTS sessions;
DROP TABLE IF EXISTS locations;
DROP TABLE IF EXISTS cities;
DROP TABLE IF EXISTS states;
DROP TABLE IF EXISTS countries;
DROP TABLE IF EXISTS business_units;
DROP TABLE IF EXISTS designations;
DROP TABLE IF EXISTS departments;
DROP TABLE IF EXISTS cost_centers;
DROP TABLE IF EXISTS profit_centers;
DROP TABLE IF EXISTS organizations;

-- ============================================================================
-- ORGANIZATIONS
-- ============================================================================
CREATE TABLE organizations (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(20) NOT NULL UNIQUE,
  type ENUM('Holding Company', 'Subsidiary', 'Branch', 'Division') NOT NULL,
  industry VARCHAR(100),
  country_code CHAR(2) NOT NULL,
  currency CHAR(3) NOT NULL,
  parent_org_id VARCHAR(50),
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  
  INDEX idx_code (code),
  INDEX idx_country (country_code),
  INDEX idx_status (status),
  INDEX idx_parent (parent_org_id),
  INDEX idx_created (created_at),
  
  FOREIGN KEY (parent_org_id) REFERENCES organizations(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Organizational entities and hierarchy';

-- ============================================================================
-- PROFIT CENTERS
-- ============================================================================
CREATE TABLE profit_centers (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(20) NOT NULL UNIQUE,
  organization_id VARCHAR(50) NOT NULL,
  region VARCHAR(100),
  currency CHAR(3) NOT NULL,
  costing_method ENUM('Standard Costing', 'Actual Costing', 'Marginal Costing'),
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_code (code),
  INDEX idx_org (organization_id),
  INDEX idx_status (status),
  INDEX idx_region (region),
  
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Profit center hierarchy for revenue tracking';

-- ============================================================================
-- COST CENTERS
-- ============================================================================
CREATE TABLE cost_centers (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(20) NOT NULL UNIQUE,
  function VARCHAR(100),
  category ENUM('Operational', 'Administrative', 'Support'),
  budget DECIMAL(15,2) DEFAULT 0.00,
  organization_id VARCHAR(50) NOT NULL,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_code (code),
  INDEX idx_org (organization_id),
  INDEX idx_status (status),
  INDEX idx_category (category),
  
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Cost centers for expense allocation';

-- ============================================================================
-- DEPARTMENTS
-- ============================================================================
CREATE TABLE departments (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(20) NOT NULL UNIQUE,
  head_user_id VARCHAR(50),
  function VARCHAR(100),
  description TEXT,
  organization_id VARCHAR(50) NOT NULL,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_code (code),
  INDEX idx_org (organization_id),
  INDEX idx_head (head_user_id),
  INDEX idx_status (status),
  
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Organizational departments';

-- ============================================================================
-- DESIGNATIONS (Job Titles)
-- ============================================================================
CREATE TABLE designations (
  id VARCHAR(50) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  code VARCHAR(20) NOT NULL UNIQUE,
  grade VARCHAR(10),
  function VARCHAR(100),
  description TEXT,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_code (code),
  INDEX idx_grade (grade),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Job titles and role hierarchy';

-- ============================================================================
-- BUSINESS UNITS
-- ============================================================================
CREATE TABLE business_units (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(20) NOT NULL UNIQUE,
  parent_org_id VARCHAR(50) NOT NULL,
  head_user_id VARCHAR(50),
  region VARCHAR(100),
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_code (code),
  INDEX idx_parent (parent_org_id),
  INDEX idx_head (head_user_id),
  INDEX idx_status (status),
  
  FOREIGN KEY (parent_org_id) REFERENCES organizations(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Business unit structure';

-- ============================================================================
-- COUNTRIES (Geographic Master)
-- ============================================================================
CREATE TABLE countries (
  code CHAR(2) PRIMARY KEY COMMENT 'ISO 3166-1 alpha-2 code',
  name VARCHAR(100) NOT NULL,
  iso_alpha2 CHAR(2) NOT NULL,
  currency CHAR(3) NOT NULL COMMENT 'ISO 4217 currency code',
  timezone VARCHAR(50),
  tax_id_type VARCHAR(50),
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_name (name),
  UNIQUE KEY unique_iso (iso_alpha2)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Country master data';

-- ============================================================================
-- STATES/PROVINCES (Geographic Master)
-- ============================================================================
CREATE TABLE states (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(10) NOT NULL,
  country_code CHAR(2) NOT NULL,
  region VARCHAR(50),
  tax_code VARCHAR(20),
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_country (country_code),
  INDEX idx_name (name),
  UNIQUE KEY unique_state_code (country_code, code),
  
  FOREIGN KEY (country_code) REFERENCES countries(code) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='State/Province master data';

-- ============================================================================
-- CITIES (Geographic Master)
-- ============================================================================
CREATE TABLE cities (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(20),
  state_code VARCHAR(10),
  country_code CHAR(2) NOT NULL,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_state (state_code),
  INDEX idx_country (country_code),
  INDEX idx_name (name),
  
  FOREIGN KEY (country_code) REFERENCES countries(code) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='City master data';

-- ============================================================================
-- LOCATIONS (Office/Facility Locations)
-- ============================================================================
CREATE TABLE locations (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(20) NOT NULL UNIQUE,
  address TEXT,
  city_id VARCHAR(50),
  country_code CHAR(2) NOT NULL,
  timezone VARCHAR(50),
  currency CHAR(3),
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_code (code),
  INDEX idx_city (city_id),
  INDEX idx_country (country_code),
  INDEX idx_status (status),
  
  FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE SET NULL,
  FOREIGN KEY (country_code) REFERENCES countries(code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Office and facility locations';

-- ============================================================================
-- IMPORT JOBS (Bulk Import Tracking)
-- ============================================================================
CREATE TABLE imports (
  job_id VARCHAR(50) PRIMARY KEY,
  user_id VARCHAR(50) NOT NULL,
  entity_type VARCHAR(50) NOT NULL COMMENT 'organizations, departments, etc.',
  filename VARCHAR(255) NOT NULL,
  status ENUM('queued', 'processing', 'completed', 'failed') DEFAULT 'queued',
  total_rows INT DEFAULT 0,
  successful_rows INT DEFAULT 0,
  failed_rows INT DEFAULT 0,
  errors TEXT COMMENT 'JSON array of error objects with row numbers',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP NULL,
  
  INDEX idx_user (user_id),
  INDEX idx_status (status),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Bulk import job tracking';

-- ============================================================================
-- AUDIT LOGS (Security & Compliance)
-- ============================================================================
CREATE TABLE audit_logs (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  actor_id VARCHAR(50) COMMENT 'User ID who performed the action',
  action VARCHAR(50) NOT NULL COMMENT 'CREATE, UPDATE, DELETE, LOGIN, etc.',
  resource_type VARCHAR(50) NOT NULL COMMENT 'organization, department, etc.',
  resource_id VARCHAR(50),
  details JSON COMMENT 'Additional context about the action',
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_actor (actor_id),
  INDEX idx_resource (resource_type, resource_id),
  INDEX idx_action (action),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Audit trail for all system actions (OWASP A09)';

-- ============================================================================
-- SESSIONS (Authentication)
-- ============================================================================
CREATE TABLE sessions (
  id VARCHAR(100) PRIMARY KEY,
  user_id VARCHAR(50) NOT NULL,
  token_hash VARCHAR(255) NOT NULL COMMENT 'SHA-256 hash of refresh token',
  expires_at TIMESTAMP NOT NULL,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_user (user_id),
  INDEX idx_expires (expires_at),
  INDEX idx_token_hash (token_hash)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='User session management';

-- ============================================================================
-- SAMPLE DATA
-- ============================================================================

-- Sample Countries
INSERT INTO countries (code, name, iso_alpha2, currency, timezone, tax_id_type, status) VALUES
('GB', 'United Kingdom', 'GB', 'GBP', 'Europe/London', 'VAT Number', 'active'),
('US', 'United States', 'US', 'USD', 'America/New_York', 'EIN', 'active'),
('DE', 'Germany', 'DE', 'EUR', 'Europe/Berlin', 'Steuernummer', 'active'),
('FR', 'France', 'FR', 'EUR', 'Europe/Paris', 'SIREN', 'active'),
('IN', 'India', 'IN', 'INR', 'Asia/Kolkata', 'GSTIN', 'active');

-- Sample Organizations
INSERT INTO organizations (id, name, code, type, industry, country_code, currency, parent_org_id, status) VALUES
('org_001', 'MOBILISE APP LAB LIMITED', 'MAL-UK', 'Holding Company', 'Technology', 'GB', 'GBP', NULL, 'active'),
('org_002', 'MOBILISE EMEA', 'MAL-EMEA', 'Division', 'Technology', 'GB', 'EUR', 'org_001', 'active');

-- Sample Profit Centers
INSERT INTO profit_centers (id, name, code, organization_id, region, currency, costing_method, status) VALUES
('pc_001', 'Europe Operations', 'PC-EU-001', 'org_001', 'Europe', 'EUR', 'Standard Costing', 'active'),
('pc_002', 'UK Operations', 'PC-UK-001', 'org_001', 'United Kingdom', 'GBP', 'Standard Costing', 'active');

-- Sample Cost Centers
INSERT INTO cost_centers (id, name, code, function, category, budget, organization_id, status) VALUES
('cc_001', 'IT Infrastructure', 'CC-IT-001', 'Information Technology', 'Operational', 250000.00, 'org_001', 'active'),
('cc_002', 'Human Resources', 'CC-HR-001', 'Human Resources', 'Administrative', 150000.00, 'org_001', 'active');

-- Sample Departments
INSERT INTO departments (id, name, code, function, description, organization_id, status) VALUES
('dept_001', 'Engineering', 'DEPT-ENG', 'Technology', 'Software development and engineering', 'org_001', 'active'),
('dept_002', 'Finance', 'DEPT-FIN', 'Finance', 'Financial operations and accounting', 'org_001', 'active');

-- Sample Designations
INSERT INTO designations (id, title, code, grade, function, description, status) VALUES
('des_001', 'Software Engineer', 'SE', 'L3', 'Engineering', 'Individual contributor role', 'active'),
('des_002', 'Senior Software Engineer', 'SSE', 'L4', 'Engineering', 'Senior individual contributor', 'active'),
('des_003', 'Engineering Manager', 'EM', 'M1', 'Engineering', 'People management role', 'active');

-- Sample Business Units
INSERT INTO business_units (id, name, code, parent_org_id, region, status) VALUES
('bu_001', 'Product Development', 'BU-PD', 'org_001', 'Europe', 'active'),
('bu_002', 'Customer Success', 'BU-CS', 'org_001', 'Europe', 'active');

-- Sample States (for US)
INSERT INTO states (id, name, code, country_code, region, tax_code, status) VALUES
('state_001', 'California', 'CA', 'US', 'West', 'CA-ST-01', 'active'),
('state_002', 'New York', 'NY', 'US', 'Northeast', 'NY-ST-01', 'active'),
('state_003', 'Texas', 'TX', 'US', 'South', 'TX-ST-01', 'active');

-- Sample Cities
INSERT INTO cities (id, name, code, state_code, country_code, status) VALUES
('city_001', 'San Francisco', 'SF', 'CA', 'US', 'active'),
('city_002', 'New York', 'NYC', 'NY', 'US', 'active'),
('city_003', 'London', 'LDN', NULL, 'GB', 'active');

-- Sample Locations
INSERT INTO locations (id, name, code, address, city_id, country_code, timezone, currency, status) VALUES
('loc_001', 'London HQ', 'LOC-LDN-01', '123 Tech Street, London EC1A 1BB', 'city_003', 'GB', 'Europe/London', 'GBP', 'active'),
('loc_002', 'San Francisco Office', 'LOC-SF-01', '456 Innovation Ave, San Francisco, CA 94105', 'city_001', 'US', 'America/Los_Angeles', 'USD', 'active');

-- ============================================================================
-- CLEANUP EVENTS (Optional - for expired sessions)
-- ============================================================================

-- Create event to clean up expired sessions (runs daily)
-- DELIMITER $$
-- CREATE EVENT IF NOT EXISTS cleanup_expired_sessions
-- ON SCHEDULE EVERY 1 DAY
-- STARTS CURRENT_TIMESTAMP
-- DO
-- BEGIN
--   DELETE FROM sessions WHERE expires_at < NOW();
-- END$$
-- DELIMITER ;

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

-- Full-text search indexes (optional, for advanced search)
-- ALTER TABLE organizations ADD FULLTEXT INDEX ft_org_search (name, code);
-- ALTER TABLE departments ADD FULLTEXT INDEX ft_dept_search (name, description);

-- ============================================================================
-- END OF SCHEMA
-- ============================================================================

-- To verify the schema:
-- SHOW TABLES;
-- DESCRIBE organizations;
-- SELECT COUNT(*) FROM organizations;
