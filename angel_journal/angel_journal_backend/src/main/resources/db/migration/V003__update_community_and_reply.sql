-- V003: Community와 Reply 테이블 업데이트
-- 작성일: 2025-11-11
-- 목적: QNA 사용방법 컬럼 추가 및 Reply auth 값 변경 (S→O, M→U, A→A)

-- 1. community 테이블에 method 컬럼 추가
ALTER TABLE community
ADD COLUMN method VARCHAR(50) NULL
COMMENT '사용방법(QNA 전용): FEATURE_REQUEST(기능요청), ETC(기타)';

-- 2. reply 테이블 auth 값 변경
-- S (최고관리자) → O (Owner)
UPDATE reply SET auth = 'O' WHERE auth = 'S';

-- M (일반회원) → U (User)
UPDATE reply SET auth = 'U' WHERE auth = 'M';

-- A (관리자)는 그대로 유지
