-- Q&A/공지 목록: category 필터 + regist_dt 정렬에 맞춘 복합 인덱스
-- (기존 단일 컬럼 인덱스만 있을 때 스캔 범위를 줄이는 용도)
CREATE INDEX idx_community_category_regist_dt ON community (category, regist_dt);
