-- H2 test schema (MariaDB DDL 기반)

CREATE TABLE bill_of_landing_ocr (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    invoice_no VARCHAR(255),
    bl_no VARCHAR(255),
    weight VARCHAR(100),
    pieces VARCHAR(100),
    shipper VARCHAR(255),
    consignee VARCHAR(255),
    type VARCHAR(30) NOT NULL,
    shipping_documents_id BIGINT NOT NULL
);

CREATE TABLE department (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE invoice_ocr (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    invoice_no VARCHAR(255),
    invoice_total VARCHAR(255),
    exporter VARCHAR(255),
    consignee VARCHAR(255),
    shipping_documents_id BIGINT NOT NULL
);

CREATE TABLE invoice_ocr_material (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    invoice_ocr_id BIGINT NOT NULL,
    material_no VARCHAR(255),
    quantity VARCHAR(255),
    uom VARCHAR(255),
    unit_price VARCHAR(255),
    coo VARCHAR(255),
    hs_code VARCHAR(255),
    line_no VARCHAR(255),
    extended_price VARCHAR(255),
    CONSTRAINT invoice_ocr_material_unique UNIQUE (invoice_ocr_id, line_no),
    CONSTRAINT invoice_ocr_material_invoice_ocr_FK FOREIGN KEY (invoice_ocr_id) REFERENCES invoice_ocr (id)
);

CREATE TABLE packing_list_ocr (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    invoice_no VARCHAR(255),
    pieces VARCHAR(255),
    shipping_documents_id BIGINT NOT NULL
);

CREATE TABLE "position" (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100)
);

CREATE TABLE menu (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE member_info (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    join_date DATE NOT NULL,
    position_id BIGINT NOT NULL,
    department_id BIGINT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT member_info_position_fk FOREIGN KEY (position_id) REFERENCES "position" (id),
    CONSTRAINT member_info_department_fk FOREIGN KEY (department_id) REFERENCES department (id)
);

CREATE TABLE member (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    login_id VARCHAR(20) NOT NULL,
    password VARCHAR(255) NOT NULL,
    auth_code VARCHAR(6),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    member_info_id BIGINT,
    role CHAR(1) NOT NULL,
    identify_key VARCHAR(100) NOT NULL,
    status CHAR(1) NOT NULL DEFAULT '1',
    last_login_time TIMESTAMP,
    CONSTRAINT member_login_id_unique UNIQUE (login_id),
    CONSTRAINT member_member_info_fk FOREIGN KEY (member_info_id) REFERENCES member_info (id)
);

CREATE TABLE progress_status (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    invoice_no VARCHAR(255) NOT NULL,
    bill_of_landing_number VARCHAR(255),
    company_id BIGINT,
    company_name VARCHAR(255),
    risk_score DECIMAL(17, 2) NOT NULL,
    degree VARCHAR(10) NOT NULL,
    status VARCHAR(10) NOT NULL,
    validation_datetime datetime,
    request_date DATE,
    approver_id BIGINT,
    decision_log VARCHAR(255),
    uploader_id BIGINT NOT NULL,
    CONSTRAINT progress_status_member_fk FOREIGN KEY (approver_id) REFERENCES member (id)
);

CREATE TABLE company_instruction (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    instruction_id VARCHAR(255) NOT NULL,
    title VARCHAR(100) NOT NULL,
    content CLOB NOT NULL,
    created_by BIGINT NOT NULL,
    updated_by BIGINT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT company_instruction_created_by_fk FOREIGN KEY (created_by) REFERENCES member (id),
    CONSTRAINT company_instruction_updated_by_fk FOREIGN KEY (updated_by) REFERENCES member (id)
);

CREATE TABLE password_reset_verification (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    member_id BIGINT NOT NULL,
    recipient_email VARCHAR(255) NOT NULL,
    auth_code_hash VARCHAR(64) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    used_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT password_reset_verification_member_fk FOREIGN KEY (member_id) REFERENCES member (id)
);

CREATE TABLE menu_role_list (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    member_id BIGINT NOT NULL,
    menu_id BIGINT NOT NULL,
    role INT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT menu_role_list_unique UNIQUE (menu_id, member_id),
    CONSTRAINT menu_role_list_member_fk FOREIGN KEY (member_id) REFERENCES member (id),
    CONSTRAINT menu_role_list_menu_fk FOREIGN KEY (menu_id) REFERENCES menu (id)
);

CREATE TABLE company (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(255) NOT NULL,
    member_id BIGINT NOT NULL,
    business_number VARCHAR(100) NOT NULL,
    CONSTRAINT company_member_fk FOREIGN KEY (member_id) REFERENCES member (id)
);

CREATE TABLE shipping_documents (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    file_url VARCHAR(512) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ocr_status INT NOT NULL DEFAULT 0,
    identify_key VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    file_size BIGINT,
    page_count INT,
    is_delete TINYINT NOT NULL DEFAULT 0
);

CREATE TABLE daily_report_data (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    uploader_id BIGINT NOT NULL,
    delivery_no VARCHAR(255),
    line_no VARCHAR(255),
    order_no VARCHAR(255),
    material_no VARCHAR(255),
    description VARCHAR(255),
    qty INT,
    uom VARCHAR(50),
    unit_price DECIMAL(17, 2),
    extended_price DECIMAL(17, 2),
    coo VARCHAR(50),
    hts VARCHAR(255),
    track_number VARCHAR(255),
    agi VARCHAR(100),
    inv_date VARCHAR(100),
    plant VARCHAR(100),
    ship_cntry VARCHAR(50),
    sloc VARCHAR(100),
    shipping_point VARCHAR(255),
    shipping_point_name VARCHAR(255),
    item_no VARCHAR(255),
    ship_to_no VARCHAR(255),
    ship_to_name VARCHAR(255),
    street VARCHAR(255),
    inco_term VARCHAR(100),
    city VARCHAR(255),
    region VARCHAR(100),
    `postalCode` VARCHAR(100),
    country VARCHAR(100),
    carrier VARCHAR(100),
    `reportRegion` VARCHAR(100),
    shipping_plnt_std_cost DECIMAL(17, 2),
    hts_2000 VARCHAR(255),
    net_weight DECIMAL(17, 2),
    weight_unit VARCHAR(100),
    eccn VARCHAR(100),
    d_prio VARCHAR(100),
    regist_by BIGINT NOT NULL,
    update_by BIGINT NOT NULL,
    regist_dt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    update_dt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT daily_report_data_member_fk FOREIGN KEY (uploader_id) REFERENCES member (id),
    CONSTRAINT daily_report_data_delivery_no_line_no_unique UNIQUE (delivery_no, line_no)
);

CREATE TABLE danger_degree (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    score_boundary DECIMAL(17, 2) NOT NULL,
    weight_boundary DECIMAL(17, 2) NOT NULL,
    degree VARCHAR(10) NOT NULL,
    company_id BIGINT,
    CONSTRAINT company_danger_degree_unique UNIQUE (company_id, degree),
    CONSTRAINT company_danger_degree_company_fk FOREIGN KEY (company_id) REFERENCES company (id)
);

CREATE TABLE decision_log (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    upload_at DATE NOT NULL,
    log_id VARCHAR(255) NOT NULL,
    inv VARCHAR(255) NOT NULL,
    bl_no VARCHAR(255),
    content VARCHAR(255),
    member_id BIGINT NOT NULL,
    company_id BIGINT NOT NULL,
    CONSTRAINT decision_log_member_fk FOREIGN KEY (member_id) REFERENCES member (id),
    CONSTRAINT decision_log_company_fk FOREIGN KEY (company_id) REFERENCES company (id)
);

CREATE TABLE instruction (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    instruction_id VARCHAR(255) NOT NULL,
    title VARCHAR(255) NOT NULL,
    content CLOB,
    author VARCHAR(255) NOT NULL,
    company_id BIGINT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_by BIGINT,
    updated_by BIGINT,
    CONSTRAINT instruction_company_fk FOREIGN KEY (company_id) REFERENCES company (id),
    CONSTRAINT instruction_created_by_fk FOREIGN KEY (created_by) REFERENCES member (id),
    CONSTRAINT instruction_updated_by_fk FOREIGN KEY (updated_by) REFERENCES member (id)
);

CREATE TABLE part_master (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT NOT NULL,
    status CHAR(1) NOT NULL DEFAULT '1',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by BIGINT,
    updated_by BIGINT,
    CONSTRAINT part_master_company_fk FOREIGN KEY (company_id) REFERENCES company (id)
);

CREATE TABLE part_master_column_def (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    part_master_id BIGINT NOT NULL,
    label VARCHAR(100) NOT NULL,
    data_type VARCHAR(20) NOT NULL DEFAULT 'STRING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_pm_col_def_master FOREIGN KEY (part_master_id) REFERENCES part_master (id)
);

CREATE TABLE part_master_row (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    part_master_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by BIGINT,
    updated_by BIGINT,
    CONSTRAINT fk_pm_row_master FOREIGN KEY (part_master_id) REFERENCES part_master (id)
);

CREATE TABLE part_master_value (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    part_master_row_id BIGINT NOT NULL,
    column_def_id BIGINT NOT NULL,
    "value" CLOB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_pm_value_row_column UNIQUE (part_master_row_id, column_def_id),
    CONSTRAINT fk_pm_val_col FOREIGN KEY (column_def_id) REFERENCES part_master_column_def (id),
    CONSTRAINT fk_pm_val_row FOREIGN KEY (part_master_row_id) REFERENCES part_master_row (id) ON DELETE CASCADE
);

CREATE TABLE rule (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    rule_id VARCHAR(255) NOT NULL,
    "condition" VARCHAR(255) NOT NULL,
    risk_score DECIMAL(17, 2) NOT NULL,
    weight DECIMAL(17, 2) NOT NULL,
    company_id BIGINT,
    detail VARCHAR(255),
    purpose VARCHAR(255),
    CONSTRAINT company_rule_company_fk FOREIGN KEY (company_id) REFERENCES company (id)
);

CREATE TABLE rule_decision_result (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    progress_status_id BIGINT NOT NULL,
    decision VARCHAR(20) NOT NULL,
    reason VARCHAR(255),
    rule_id VARCHAR(255) NOT NULL,
    company_id BIGINT,
    "condition" VARCHAR(255) NOT NULL,
    risk_score DECIMAL(17, 2) NOT NULL,
    weight DECIMAL(17, 2) NOT NULL,
    detail VARCHAR(255),
    purpose VARCHAR(255),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT rule_decision_result_progress_status_fk FOREIGN KEY (progress_status_id) REFERENCES progress_status (id)
);

CREATE TABLE template (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(10) NOT NULL,
    description VARCHAR(255) NOT NULL,
    company_id BIGINT NOT NULL,
    CONSTRAINT template_company_fk FOREIGN KEY (company_id) REFERENCES company (id)
);

CREATE TABLE ocr_column (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100) NOT NULL,
    notes VARCHAR(255),
    template_id BIGINT NOT NULL,
    CONSTRAINT ocr_column_template_fk FOREIGN KEY (template_id) REFERENCES template (id)
);
