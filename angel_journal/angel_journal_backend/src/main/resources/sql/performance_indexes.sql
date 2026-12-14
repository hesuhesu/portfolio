-- 접속자 집계 성능 최적화를 위한 인덱스 추가

-- 1. login_stat 테이블 인덱스
-- 날짜 범위 검색 최적화
CREATE INDEX IF NOT EXISTS idx_login_stat_statdate ON login_stat (statdate);

-- 지역별 집계 최적화
CREATE INDEX IF NOT EXISTS idx_login_stat_region_date ON login_stat (region01, region02, statdate);

-- 성별 집계 최적화
CREATE INDEX IF NOT EXISTS idx_login_stat_gender_date ON login_stat (gender, statdate);

-- 복합 인덱스 (가장 자주 사용되는 조합)
CREATE INDEX IF NOT EXISTS idx_login_stat_composite ON login_stat (statdate, region01, region02, gender);

-- 2. login_log 테이블 인덱스
-- 실시간 접속자 조회 최적화
CREATE INDEX IF NOT EXISTS idx_login_log_member_id_idx ON login_log (member_id, idx DESC);

-- 최근 로그인 기록 조회 최적화
CREATE INDEX IF NOT EXISTS idx_login_log_login_dt ON login_log (login_dt DESC);

-- 복합 인덱스 (실시간 접속자 조회용)
CREATE INDEX IF NOT EXISTS idx_login_log_member_login_dt ON login_log (member_id, login_dt DESC);

-- 3. member 테이블 인덱스
-- 로그인 상태 조회 최적화
CREATE INDEX IF NOT EXISTS idx_member_loginsts_dbsts ON member (loginsts, dbsts);

-- 학교 조인 최적화
CREATE INDEX IF NOT EXISTS idx_member_school_oid ON member (school_oid);

-- 4. school 테이블 인덱스
-- 지역별 조회 최적화
CREATE INDEX IF NOT EXISTS idx_school_region ON school (region01, region02);

-- 통계 정보 업데이트
ANALYZE TABLE login_stat;
ANALYZE TABLE login_log;
ANALYZE TABLE member;
ANALYZE TABLE school;