CREATE DATABASE msme_credit_platform;
USE msme_credit_platform;

CREATE TABLE users(
    user_id CHAR(36) PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(150) UNIQUE,
    password_hash VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE applications (
    application_id CHAR(36) PRIMARY KEY,
    owner_id CHAR(36),
    status VARCHAR(50) DEFAULT 'DRAFT',
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (owner_id) REFERENCES users(user_id)
);

CREATE TABLE business_info (
    business_id CHAR(36) PRIMARY KEY,
    application_id CHAR(36),
    
    legal_name VARCHAR(150),
    registration_id VARCHAR(100),
    industry VARCHAR(100),
    incorporation_date DATE,
    annual_revenue DECIMAL(12,2),

    FOREIGN KEY (application_id) REFERENCES applications(application_id)
);

CREATE TABLE psychometric_tests (
    test_id CHAR(36) PRIMARY KEY,
    application_id CHAR(36),
    
    time_taken_seconds INT,
    user_device VARCHAR(50),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (application_id) REFERENCES applications(application_id)
);

CREATE TABLE psychometric_answers (
    answer_id CHAR(36) PRIMARY KEY,
    test_id CHAR(36),
    
    question_id VARCHAR(50),
    value INT,

    FOREIGN KEY (test_id) REFERENCES psychometric_tests(test_id)
);

CREATE TABLE transactions (
    transaction_id CHAR(36) PRIMARY KEY,
    application_id CHAR(36),
    
    tx_date DATE,
    amount DECIMAL(12,2),
    type VARCHAR(20),
    category VARCHAR(100),

    FOREIGN KEY (application_id) REFERENCES applications(application_id)
);

CREATE TABLE transaction_summary (
    summary_id CHAR(36) PRIMARY KEY,
    application_id CHAR(36),

    total_inflow DECIMAL(12,2),
    total_outflow DECIMAL(12,2),
    net_cash_flow DECIMAL(12,2),
    analyzed_period VARCHAR(50),

    FOREIGN KEY (application_id) REFERENCES applications(application_id)
);

CREATE TABLE credit_scores (
    score_id CHAR(36) PRIMARY KEY,
    application_id CHAR(36),

    total_score INT,
    max_possible INT,

    financial_score INT,
    psychometric_score INT,
    alternative_data_score INT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (application_id) REFERENCES applications(application_id)
);

CREATE TABLE loan_decisions (
    decision_id CHAR(36) PRIMARY KEY,
    application_id CHAR(36),

    status VARCHAR(50),
    grade VARCHAR(10),

    offered_amount DECIMAL(12,2),
    interest_rate DECIMAL(5,2),
    tenure_months INT,
    repayment_start DATE,

    FOREIGN KEY (application_id) REFERENCES applications(application_id)
);

CREATE TABLE cashflow_chart (
    chart_id CHAR(36) PRIMARY KEY,
    application_id CHAR(36),

    month VARCHAR(20),
    value DECIMAL(12,2),

    FOREIGN KEY (application_id) REFERENCES applications(application_id)
);





