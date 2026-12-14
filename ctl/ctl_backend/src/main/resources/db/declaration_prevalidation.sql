-- 신고서 업로드 사전검증 결과 (MariaDB 등 운영 DB 수동 적용)
CREATE TABLE IF NOT EXISTS declaration_prevalidation (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    progress_status_id BIGINT NOT NULL COMMENT 'progress_status.id',
    declaration_no VARCHAR(100) NULL COMMENT '신고번호',
    invoice_no VARCHAR(100) NOT NULL COMMENT 'invoiceNo (= component_1)',
    file_id BIGINT NULL COMMENT 'import_declaration_file.id',
    fully_matched TINYINT NOT NULL DEFAULT 0 COMMENT '전체 일치 여부',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT declaration_prevalidation_progress_fk
        FOREIGN KEY (progress_status_id) REFERENCES progress_status (id)
);

CREATE INDEX idx_declaration_prevalidation_progress
    ON declaration_prevalidation (progress_status_id);

CREATE TABLE IF NOT EXISTS declaration_prevalidation_item (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    prevalidation_id BIGINT NOT NULL,
    section VARCHAR(20) NOT NULL COMMENT 'COMMON | LINE | LINE_ROW',
    line_no VARCHAR(50) NULL,
    row_no VARCHAR(50) NULL,
    field_key VARCHAR(100) NOT NULL,
    field_label VARCHAR(200) NOT NULL,
    left_value VARCHAR(500) NULL COMMENT '기준(DR/PM/고정값)',
    right_value VARCHAR(500) NULL COMMENT '신고서 값',
    matched TINYINT NOT NULL DEFAULT 0,
    sort_order INT NOT NULL DEFAULT 0,
    CONSTRAINT declaration_prevalidation_item_fk
        FOREIGN KEY (prevalidation_id) REFERENCES declaration_prevalidation (id) ON DELETE CASCADE
);

CREATE INDEX idx_declaration_prevalidation_item_parent
    ON declaration_prevalidation_item (prevalidation_id, sort_order);
