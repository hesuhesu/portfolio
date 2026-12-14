-- login_stat 테이블에 성별 정보 업데이트
-- 기존 데이터에 성별 정보가 없어서 g5_member 테이블과 조인하여 성별 정보를 채움

-- 1. 기존 login_stat 데이터에 성별 정보 업데이트
-- 이 쿼리는 시간이 오래 걸릴 수 있으므로 배치로 실행하는 것을 권장
UPDATE login_stat ls
SET ls.gender = (
    SELECT CASE 
        WHEN COUNT(CASE WHEN g5m.mb_sex = 'M' THEN 1 END) > COUNT(CASE WHEN g5m.mb_sex = 'F' THEN 1 END) 
        THEN 'M'
        WHEN COUNT(CASE WHEN g5m.mb_sex = 'F' THEN 1 END) > COUNT(CASE WHEN g5m.mb_sex = 'M' THEN 1 END) 
        THEN 'F'
        ELSE 'A' -- 동일하거나 데이터가 없는 경우 전체로 처리
    END
    FROM member mb
    INNER JOIN school sc ON mb.school_oid = sc.oid
    LEFT JOIN g5_member g5m ON g5m.mb_id = mb.member_id
    WHERE sc.region01 = ls.region01 
      AND sc.region02 = ls.region02
      AND DATE(mb.login_dt) = ls.statdate
      AND mb.dbsts = 'A'
)
WHERE ls.gender IS NULL OR ls.gender = '';

-- 2. 성별별로 분리된 통계 데이터 생성 (더 정확한 방법)
-- 기존 데이터를 성별별로 분리하여 새로운 레코드 생성
INSERT INTO login_stat (year, month, date, statdate, region01, region02, gender, cnt)
SELECT 
    YEAR(ls.statdate) as year,
    MONTH(ls.statdate) as month,
    DAYOFMONTH(ls.statdate) as date,
    ls.statdate,
    ls.region01,
    ls.region02,
    g5m.mb_sex as gender,
    COUNT(*) as cnt
FROM login_stat ls
INNER JOIN member mb ON 1=1  -- 지역 기반 조인
INNER JOIN school sc ON mb.school_oid = sc.oid 
    AND sc.region01 = ls.region01 
    AND sc.region02 = ls.region02
LEFT JOIN g5_member g5m ON g5m.mb_id = mb.member_id
WHERE ls.gender IS NULL OR ls.gender = '' OR ls.gender = 'A'
  AND DATE(mb.login_dt) = ls.statdate
  AND mb.dbsts = 'A'
  AND g5m.mb_sex IN ('M', 'F')
GROUP BY ls.statdate, ls.region01, ls.region02, g5m.mb_sex
ON DUPLICATE KEY UPDATE cnt = VALUES(cnt);

-- 3. 기존의 성별 정보가 없는 레코드 삭제 (선택사항)
-- DELETE FROM login_stat WHERE gender IS NULL OR gender = '' OR gender = 'A';