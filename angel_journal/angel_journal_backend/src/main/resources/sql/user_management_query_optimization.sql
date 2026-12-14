-- 🚀 회원 정보 관리 페이지 쿼리 성능 최적화
-- 목표: 회원 목록 조회 속도 개선

-- 1. 회원 검색 인덱스 (integrate_yn, dbsts, regist_dt)
CREATE INDEX IF NOT EXISTS idx_member_integrate_dbsts_regist 
ON member (integrate_yn, dbsts, regist_dt DESC);

-- 2. 회원 ID 검색 인덱스 (LIKE 검색 최적화)
CREATE INDEX IF NOT EXISTS idx_member_id_search 
ON member (member_id);

-- 3. 천사방 회원 OID 인덱스
CREATE INDEX IF NOT EXISTS idx_member_bang1004_oid 
ON member (bang_1004_member_oid);

-- 4. 회원-학교 조인 최적화 인덱스
CREATE INDEX IF NOT EXISTS idx_member_school_member_oid 
ON member_school (member_oid, approved_yn);

CREATE INDEX IF NOT EXISTS idx_member_school_school_oid 
ON member_school (school_oid);

-- 5. 회원-학교 대기 조인 최적화 인덱스
CREATE INDEX IF NOT EXISTS idx_member_school_waiting_member_oid 
ON member_school_waiting (member_oid);

CREATE INDEX IF NOT EXISTS idx_member_school_waiting_school_oid 
ON member_school_waiting (school_oid);

-- 6. 학교 검색 인덱스
CREATE INDEX IF NOT EXISTS idx_school_name_search 
ON school (school_name);

CREATE INDEX IF NOT EXISTS idx_school_business_num_search 
ON school (business_num);

-- 7. 통계 정보 업데이트
ANALYZE TABLE member;
ANALYZE TABLE member_school;
ANALYZE TABLE member_school_waiting;
ANALYZE TABLE school;

-- 8. 성능 테스트 쿼리
/*
-- 회원 목록 조회 테스트
EXPLAIN SELECT * FROM(
    SELECT
        m.oid AS member_oid,
        SUBSTRING(m.member_id, 5) AS member_id,
        CONVERT(AES_DECRYPT(UNHEX(m.member_name), 'key') USING utf8mb4) AS member_name,
        s.school_name AS school_name,
        s.business_num AS business_num,
        s.region01 AS region01,
        s.oid AS school_oid,
        m.level AS level,
        CONVERT(AES_DECRYPT(UNHEX(m.tel), 'key') USING utf8mb4) AS tel,
        m.login_cnt AS login_cnt,
        DATE_FORMAT(m.regist_dt, '%Y%m%d') AS regist_dt,
        CASE
            WHEN m.loginsts = 'Y' THEN '접속중'
            WHEN m.login_dt IS NOT NULL THEN DATE_FORMAT(m.login_dt, '%Y%m%d')
            ELSE ''
        END AS login_status,
        IFNULL(DATE_FORMAT(m.login_dt, '%Y%m%d'), '') AS login_dt,
        m.dbsts AS dbsts,
        IFNULL(m.admin_memo, '') AS admin_memo,
        IFNULL(m.email, '') AS email,
        IFNULL(ms.admin_yn, 'N') AS admin_yn,
        IFNULL(ms.admin_yn, 'N') AS school_admin_yn,
        IFNULL(ms.approved_yn, 'N') AS school_approved_yn,
        'N' AS school_admin_waiting_yn,
        m.bang_1004_member_oid,
        m.using_menu
    FROM member m
    LEFT JOIN member_school ms on m.oid = ms.member_oid
    LEFT JOIN school s ON ms.school_oid = s.oid
    WHERE m.dbsts = 'A' AND m.integrate_yn = 'Y'
    
    UNION ALL
    
    SELECT
        m.oid AS member_oid,
        SUBSTRING(m.member_id, 5) AS member_id,
        CONVERT(AES_DECRYPT(UNHEX(m.member_name), 'key') USING utf8mb4) AS member_name,
        s.school_name AS school_name,
        s.business_num AS business_num,
        s.region01 AS region01,
        s.oid AS school_oid,
        m.level AS level,
        CONVERT(AES_DECRYPT(UNHEX(m.tel), 'key') USING utf8mb4) AS tel,
        m.login_cnt AS login_cnt,
        DATE_FORMAT(m.regist_dt, '%Y%m%d') AS regist_dt,
        CASE
            WHEN m.loginsts = 'Y' THEN '접속중'
            WHEN m.login_dt IS NOT NULL THEN DATE_FORMAT(m.login_dt, '%Y%m%d')
            ELSE ''
        END AS login_status,
        IFNULL(DATE_FORMAT(m.login_dt, '%Y%m%d'), '') AS login_dt,
        m.dbsts AS dbsts,
        IFNULL(m.admin_memo, '') AS admin_memo,
        IFNULL(m.email, '') AS email,
        'N' AS admin_yn,
        'N' AS school_admin_yn,
        'N' AS school_approved_yn,
        'Y' AS school_admin_waiting_yn,
        m.bang_1004_member_oid,
        m.using_menu
    FROM member m
    LEFT JOIN member_school_waiting ms on m.oid = ms.member_oid
    LEFT JOIN school s ON ms.school_oid = s.oid
    WHERE m.dbsts = 'A' AND m.integrate_yn = 'Y'
) t
WHERE t.member_oid IS NOT NULL
ORDER BY t.regist_dt DESC
LIMIT 20 OFFSET 0;
*/
