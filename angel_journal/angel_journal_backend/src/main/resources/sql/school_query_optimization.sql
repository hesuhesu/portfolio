-- 🚀 학교관리 페이지 쿼리 성능 최적화
-- 목표: 학교 목록 조회 속도 개선

-- 1. 학교 검색 인덱스 (del_yn, regist_dt, school_name)
CREATE INDEX IF NOT EXISTS idx_school_del_regist_name 
ON school (del_yn, regist_dt DESC, school_name ASC);

-- 2. 학교명 검색 인덱스 (LIKE 검색 최적화)
CREATE INDEX IF NOT EXISTS idx_school_name_search 
ON school (school_name);

-- 3. 사업자번호 검색 인덱스
CREATE INDEX IF NOT EXISTS idx_school_business_num 
ON school (business_num);

-- 4. 통계 정보 업데이트
ANALYZE TABLE school;

-- 5. 성능 테스트 쿼리
/*
-- 학교 목록 조회 테스트
EXPLAIN SELECT 
    oid, school_name, type, school_sub, business_num, 
    zip, addr1, addr2, region01, region02, regist_dt, update_dt
FROM school
WHERE del_yn != 'Y'
ORDER BY regist_dt DESC, school_name ASC
LIMIT 20 OFFSET 0;

-- 학교명 검색 테스트
EXPLAIN SELECT 
    oid, school_name, type, school_sub, business_num, 
    zip, addr1, addr2, region01, region02, regist_dt, update_dt
FROM school
WHERE del_yn != 'Y'
AND school_name LIKE '%초등학교%'
ORDER BY regist_dt DESC, school_name ASC
LIMIT 20 OFFSET 0;
*/
