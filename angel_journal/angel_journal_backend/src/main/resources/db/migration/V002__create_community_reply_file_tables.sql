-- Community 파일 테이블 생성
CREATE TABLE IF NOT EXISTS community_file (
    oid INT AUTO_INCREMENT PRIMARY KEY COMMENT '파일 고유 ID',
    community_oid INT NOT NULL COMMENT '게시글 OID (FK)',
    name VARCHAR(255) NOT NULL COMMENT 'UUID 파일명',
    origin_name VARCHAR(255) NOT NULL COMMENT '원본 파일명',
    path VARCHAR(500) NOT NULL COMMENT '파일 경로',
    type VARCHAR(50) DEFAULT 'IMAGE' COMMENT '파일 타입 (IMAGE, PDF 등)',
    regist_dt DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '생성일시',
    update_dt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '수정일시',
    FOREIGN KEY (community_oid) REFERENCES community(oid) ON DELETE CASCADE,
    INDEX idx_community_oid (community_oid)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='커뮤니티 게시글 첨부파일';

-- Reply 파일 테이블 생성
CREATE TABLE IF NOT EXISTS reply_file (
    oid INT AUTO_INCREMENT PRIMARY KEY COMMENT '파일 고유 ID',
    reply_oid INT NOT NULL COMMENT '댓글 OID (FK)',
    name VARCHAR(255) NOT NULL COMMENT 'UUID 파일명',
    origin_name VARCHAR(255) NOT NULL COMMENT '원본 파일명',
    path VARCHAR(500) NOT NULL COMMENT '파일 경로',
    type VARCHAR(50) DEFAULT 'IMAGE' COMMENT '파일 타입 (IMAGE, PDF 등)',
    regist_dt DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '생성일시',
    update_dt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '수정일시',
    FOREIGN KEY (reply_oid) REFERENCES reply(oid) ON DELETE CASCADE,
    INDEX idx_reply_oid (reply_oid)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='댓글 첨부파일';
