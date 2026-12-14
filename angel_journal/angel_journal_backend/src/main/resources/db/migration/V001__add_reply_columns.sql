-- Reply 테이블에 계층 구조 및 파일 첨부 기능을 위한 컬럼 추가
-- 작성일: 2025-11-11
-- 목적: 답글(대댓글) 기능 및 댓글 첨부파일 기능 추가

-- 1. 답글 계층 구조를 위한 parent_reply_oid 컬럼 추가
ALTER TABLE ilg1004.reply
ADD COLUMN parent_reply_oid INT NULL COMMENT '부모 댓글 OID (NULL이면 원댓글, 값이 있으면 답글)' AFTER com_id;

-- 2. 파일 첨부 기능을 위한 컬럼 추가
ALTER TABLE ilg1004.reply
ADD COLUMN fname VARCHAR(255) NULL COMMENT '첨부파일명' AFTER secret_yn,
ADD COLUMN fsize VARCHAR(50) NULL COMMENT '파일 크기 (bytes)' AFTER fname,
ADD COLUMN down INT DEFAULT 0 COMMENT '다운로드 횟수' AFTER fsize;

-- 3. parent_reply_oid에 대한 외래키 제약조건 추가 (self-reference)
ALTER TABLE ilg1004.reply
ADD CONSTRAINT fk_reply_parent
FOREIGN KEY (parent_reply_oid) REFERENCES ilg1004.reply(oid) ON DELETE CASCADE;

-- 4. 성능을 위한 인덱스 추가
ALTER TABLE ilg1004.reply
ADD INDEX idx_parent_reply (parent_reply_oid);

-- 5. 기존 데이터 처리: 기존 댓글은 모두 원댓글로 설정 (parent_reply_oid = NULL)
-- 이미 NULL이 기본값이므로 별도 작업 불필요

COMMIT;
