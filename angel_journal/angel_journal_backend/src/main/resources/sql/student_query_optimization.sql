-- 🚀 학생 조회 성능 최적화
-- 목표: 500명 조회 3초 → 0.5초

-- 1. 기존 인덱스 확인
SHOW INDEX FROM student;

-- 2. 핵심 조회 조건 인덱스 (가장 중요)
CREATE INDEX IF NOT EXISTS idx_student_school_basic 
ON student (school_oid, school_sub, year);

-- 3. 요보호/특수반 조회 최적화
CREATE INDEX IF NOT EXISTS idx_student_care_type 
ON student (school_oid, tocare_yn, special_yn);

-- 4. 정렬 최적화 인덱스
CREATE INDEX IF NOT EXISTS idx_student_sort_optimized 
ON student (school_oid, year, grade, class, oid);

-- 5. 복합 조건 최적화
CREATE INDEX IF NOT EXISTS idx_student_composite_fast 
ON student (school_oid, school_sub, year, tocare_yn, special_yn);

-- 6. 통계 정보 업데이트
ANALYZE TABLE student;

-- 7. 성능 테스트 쿼리
/*
-- 일반 조회 테스트
EXPLAIN SELECT * FROM student 
WHERE school_oid = 1 AND school_sub = 'E' 
ORDER BY LPAD(grade, 3, '0'), LPAD(class, 3, '0'), oid 
LIMIT 500;

-- 고속 조회 테스트  
EXPLAIN SELECT * FROM student 
WHERE school_oid = 1 AND school_sub = 'E' 
ORDER BY oid 
LIMIT 500;

-- 실행 시간 측정
SELECT BENCHMARK(100, (
    SELECT COUNT(*) FROM student 
    WHERE school_oid = 1 AND school_sub = 'E'
));
*/