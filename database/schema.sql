-- HRMS1 database schema
-- Human Resource Management System

CREATE DATABASE IF NOT EXISTS HRMS1
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE HRMS1;

-- ==========================================================
-- Lookup / organizational tables
-- ==========================================================

CREATE TABLE departments (
  department_id     INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  department_name   VARCHAR(150) NOT NULL,
  created_at         TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at         TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE positions (
  position_id        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  position_title      VARCHAR(150) NOT NULL,
  salary_grade         VARCHAR(20) NULL,
  created_at         TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at         TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ==========================================================
-- Core employee / account table
-- ==========================================================

CREATE TABLE employees (
  employee_id        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_no        VARCHAR(30) NOT NULL UNIQUE,
  username             VARCHAR(50) NOT NULL UNIQUE,
  password_hash        VARCHAR(255) NOT NULL,
  role                  ENUM('employee','supervisor','admin') NOT NULL DEFAULT 'employee',
  first_name           VARCHAR(100) NOT NULL,
  middle_name          VARCHAR(100) NULL,
  last_name            VARCHAR(100) NOT NULL,
  suffix                VARCHAR(20) NULL,
  birth_date           DATE NULL,
  birth_place          VARCHAR(150) NULL,
  gender                ENUM('male','female') NULL,
  civil_status          ENUM('single','married','widowed','separated') NULL,
  citizenship           VARCHAR(50) NULL,
  religion              VARCHAR(50) NULL,
  department_id       INT UNSIGNED NULL,
  position_id          INT UNSIGNED NULL,
  supervisor_id        INT UNSIGNED NULL,
  profile_photo_path    VARCHAR(255) NULL,
  employee_status      ENUM('active','inactive','resigned','terminated') NOT NULL DEFAULT 'active',
  created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_emp_department FOREIGN KEY (department_id) REFERENCES departments(department_id) ON DELETE SET NULL,
  CONSTRAINT fk_emp_position FOREIGN KEY (position_id) REFERENCES positions(position_id) ON DELETE SET NULL,
  CONSTRAINT fk_emp_supervisor FOREIGN KEY (supervisor_id) REFERENCES employees(employee_id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ==========================================================
-- Basic Profile
-- ==========================================================

CREATE TABLE employee_contacts (
  contact_id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id         INT UNSIGNED NOT NULL,
  contact_type         ENUM('mobile','landline','email','emergency') NOT NULL,
  contact_value         VARCHAR(150) NOT NULL,
  contact_person        VARCHAR(150) NULL,
  relationship          VARCHAR(80) NULL,
  remarks               VARCHAR(255) NULL,
  CONSTRAINT fk_contact_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE employee_addresses (
  address_id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id          INT UNSIGNED NOT NULL,
  address_type          ENUM('present','permanent','provincial') NOT NULL,
  address_line          VARCHAR(255) NULL,
  barangay              VARCHAR(100) NULL,
  city_municipality      VARCHAR(100) NULL,
  province               VARCHAR(100) NULL,
  zip_code               VARCHAR(20) NULL,
  country                VARCHAR(100) NOT NULL DEFAULT 'Philippines',
  CONSTRAINT fk_address_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE employee_children (
  child_id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id          INT UNSIGNED NOT NULL,
  full_name              VARCHAR(150) NOT NULL,
  birth_date             DATE NULL,
  gender                  ENUM('male','female') NULL,
  CONSTRAINT fk_child_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE employee_parents (
  parent_id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id           INT UNSIGNED NOT NULL,
  parent_type             ENUM('father','mother') NOT NULL,
  full_name                VARCHAR(150) NOT NULL,
  birth_date               DATE NULL,
  occupation                VARCHAR(150) NULL,
  contact_no                VARCHAR(50) NULL,
  CONSTRAINT fk_parent_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE employee_siblings (
  sibling_id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id            INT UNSIGNED NOT NULL,
  full_name                 VARCHAR(150) NOT NULL,
  birth_date                DATE NULL,
  gender                     ENUM('male','female') NULL,
  CONSTRAINT fk_sibling_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE employee_skills (
  skill_id                INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id             INT UNSIGNED NOT NULL,
  skill_name                 VARCHAR(150) NOT NULL,
  proficiency_level          ENUM('beginner','intermediate','advanced','expert') NOT NULL DEFAULT 'beginner',
  remarks                    VARCHAR(255) NULL,
  CONSTRAINT fk_skill_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Added Profile: supplementary / miscellaneous profile documents & info
CREATE TABLE employee_added_profile (
  added_profile_id        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id              INT UNSIGNED NOT NULL,
  item_type                   VARCHAR(100) NOT NULL,
  item_description             VARCHAR(255) NULL,
  file_path                    VARCHAR(255) NULL,
  date_added                   DATE NOT NULL,
  CONSTRAINT fk_addedprofile_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================================
-- Employment
-- ==========================================================

CREATE TABLE employee_employment (
  employment_id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id               INT UNSIGNED NOT NULL,
  employment_type              ENUM('regular','probationary','contractual','job_order','part_time') NOT NULL DEFAULT 'probationary',
  date_hired                    DATE NOT NULL,
  regularization_date            DATE NULL,
  employment_status              ENUM('active','on_leave','resigned','terminated','retired') NOT NULL DEFAULT 'active',
  division                        VARCHAR(150) NULL,
  unit                             VARCHAR(150) NULL,
  basic_salary                     DECIMAL(12,2) NULL,
  CONSTRAINT fk_employment_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================================
-- Attendance
-- ==========================================================

CREATE TABLE biometric_logs (
  log_id                    BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id                INT UNSIGNED NOT NULL,
  log_datetime                 DATETIME NOT NULL,
  device_id                     VARCHAR(50) NULL,
  log_type                       ENUM('time_in','time_out','break_out','break_in') NOT NULL,
  CONSTRAINT fk_biolog_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE daily_time_records (
  dtr_id                     BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id                 INT UNSIGNED NOT NULL,
  log_date                      DATE NOT NULL,
  time_in                        TIME NULL,
  break_out                      TIME NULL,
  break_in                       TIME NULL,
  time_out                       TIME NULL,
  total_hours                    DECIMAL(5,2) NULL,
  remarks                         VARCHAR(255) NULL,
  CONSTRAINT fk_dtr_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE,
  UNIQUE KEY uq_dtr_employee_date (employee_id, log_date)
) ENGINE=InnoDB;

CREATE TABLE time_slips (
  time_slip_id                BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id                   INT UNSIGNED NOT NULL,
  slip_date                       DATE NOT NULL,
  time_in                          TIME NULL,
  time_out                         TIME NULL,
  reason                            VARCHAR(255) NULL,
  status                             ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  CONSTRAINT fk_timeslip_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE work_schedules (
  schedule_id                  INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id                    INT UNSIGNED NOT NULL,
  schedule_name                    VARCHAR(100) NOT NULL,
  days_of_week                      VARCHAR(50) NOT NULL,
  time_in                            TIME NOT NULL,
  time_out                           TIME NOT NULL,
  effective_date                     DATE NOT NULL,
  CONSTRAINT fk_schedule_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE leave_benefits (
  leave_benefit_id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id                      INT UNSIGNED NOT NULL,
  leave_type                          VARCHAR(80) NOT NULL,
  credits_earned                       DECIMAL(6,2) NOT NULL DEFAULT 0,
  credits_used                         DECIMAL(6,2) NOT NULL DEFAULT 0,
  credits_balance                      DECIMAL(6,2) NOT NULL DEFAULT 0,
  as_of_date                            DATE NOT NULL,
  CONSTRAINT fk_leavebenefit_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE leave_applications (
  leave_application_id            BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id                       INT UNSIGNED NOT NULL,
  leave_type                           VARCHAR(80) NOT NULL,
  date_from                             DATE NOT NULL,
  date_to                               DATE NOT NULL,
  no_of_days                            DECIMAL(5,2) NOT NULL,
  reason                                 VARCHAR(255) NULL,
  status                                  ENUM('pending','approved','rejected','cancelled') NOT NULL DEFAULT 'pending',
  filed_date                              DATE NOT NULL,
  approved_by                             INT UNSIGNED NULL,
  CONSTRAINT fk_leaveapp_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE,
  CONSTRAINT fk_leaveapp_approver FOREIGN KEY (approved_by) REFERENCES employees(employee_id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE official_travels (
  travel_id                         BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id                         INT UNSIGNED NOT NULL,
  date_from                             DATE NOT NULL,
  date_to                               DATE NOT NULL,
  destination                           VARCHAR(255) NOT NULL,
  purpose                               VARCHAR(255) NULL,
  status                                 ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  CONSTRAINT fk_travel_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE time_corrections (
  correction_id                       BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id                           INT UNSIGNED NOT NULL,
  log_date                                DATE NOT NULL,
  requested_time_in                        TIME NULL,
  requested_time_out                       TIME NULL,
  reason                                    VARCHAR(255) NULL,
  status                                     ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  CONSTRAINT fk_correction_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE overtime_records (
  overtime_id                           BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id                             INT UNSIGNED NOT NULL,
  ot_date                                    DATE NOT NULL,
  time_start                                  TIME NOT NULL,
  time_end                                    TIME NOT NULL,
  total_hours                                  DECIMAL(5,2) NULL,
  reason                                        VARCHAR(255) NULL,
  status                                         ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  CONSTRAINT fk_overtime_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE undertime_records (
  undertime_id                           BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id                              INT UNSIGNED NOT NULL,
  ut_date                                     DATE NOT NULL,
  time_start                                   TIME NOT NULL,
  time_end                                     TIME NOT NULL,
  total_hours                                   DECIMAL(5,2) NULL,
  reason                                         VARCHAR(255) NULL,
  status                                          ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  CONSTRAINT fk_undertime_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================================
-- Payroll
-- ==========================================================

CREATE TABLE payroll_periods (
  payroll_period_id                        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  period_name                                 VARCHAR(100) NOT NULL,
  date_from                                     DATE NOT NULL,
  date_to                                       DATE NOT NULL,
  pay_date                                      DATE NOT NULL,
  status                                          ENUM('open','processing','closed') NOT NULL DEFAULT 'open'
) ENGINE=InnoDB;

CREATE TABLE payroll_records (
  payroll_record_id                          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id                                  INT UNSIGNED NOT NULL,
  payroll_period_id                             INT UNSIGNED NOT NULL,
  basic_pay                                       DECIMAL(12,2) NOT NULL DEFAULT 0,
  overtime_pay                                    DECIMAL(12,2) NOT NULL DEFAULT 0,
  allowances                                      DECIMAL(12,2) NOT NULL DEFAULT 0,
  deductions                                      DECIMAL(12,2) NOT NULL DEFAULT 0,
  gross_pay                                       DECIMAL(12,2) NOT NULL DEFAULT 0,
  net_pay                                         DECIMAL(12,2) NOT NULL DEFAULT 0,
  status                                           ENUM('draft','processed','released') NOT NULL DEFAULT 'draft',
  CONSTRAINT fk_payroll_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE,
  CONSTRAINT fk_payroll_period FOREIGN KEY (payroll_period_id) REFERENCES payroll_periods(payroll_period_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================================
-- Other Tools
-- ==========================================================

CREATE TABLE payroll_status (
  payroll_status_id                           BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id                                   INT UNSIGNED NOT NULL,
  payroll_period_id                              INT UNSIGNED NOT NULL,
  status                                           ENUM('pending','processed','released','on_hold') NOT NULL DEFAULT 'pending',
  remarks                                           VARCHAR(255) NULL,
  updated_at                                        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_payrollstatus_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE,
  CONSTRAINT fk_payrollstatus_period FOREIGN KEY (payroll_period_id) REFERENCES payroll_periods(payroll_period_id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE transactions (
  transaction_id                                BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  employee_id                                     INT UNSIGNED NOT NULL,
  transaction_type                                   VARCHAR(80) NOT NULL,
  description                                         VARCHAR(255) NULL,
  amount                                              DECIMAL(12,2) NOT NULL DEFAULT 0,
  transaction_date                                    DATE NOT NULL,
  reference_no                                        VARCHAR(80) NULL,
  CONSTRAINT fk_transaction_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================================
-- Seed data
-- ==========================================================

INSERT INTO departments (department_name) VALUES
  ('Human Resources'), ('Information Technology'), ('Finance'), ('Operations');

INSERT INTO positions (position_title, salary_grade) VALUES
  ('HR Officer', 'SG-11'), ('Software Developer', 'SG-15'), ('Accountant', 'SG-12'), ('Operations Staff', 'SG-8');

-- default password for both accounts is "password" (bcrypt hash)
INSERT INTO employees
  (employee_no, username, password_hash, role, first_name, middle_name, last_name, birth_date, gender, civil_status, department_id, position_id, employee_status)
VALUES
  ('EMP-0001', 'admin', '$2y$10$do9f16RNhHHQggGonn9QKuY25uPpKER.K373jHD9cdDKZXFUKKvFC', 'admin', 'Juan', 'Santos', 'Dela Cruz', '1990-05-14', 'male', 'married', 1, 1, 'active'),
  ('EMP-0002', 'jdoe', '$2y$10$do9f16RNhHHQggGonn9QKuY25uPpKER.K373jHD9cdDKZXFUKKvFC', 'employee', 'Jane', 'Reyes', 'Doe', '1995-08-22', 'female', 'single', 2, 2, 'active');
