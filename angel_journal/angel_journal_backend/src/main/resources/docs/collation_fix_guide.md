# MySQL Collation 오류 해결 가이드

## 오류 상황
```
java.sql.SQLException: (conn=261054) Illegal mix of collations for operation 'concat'
```

## 원인
- MySQL에서 서로 다른 문자 집합(charset)이나 collation을 가진 컬럼들을 CONCAT할 때 발생
- 이모지(🔍)와 한글, 영문이 섞인 문자열 처리 시 충돌

## 해결 방법

### 1. 디버깅 쿼리 단순화 ✅
```sql
-- 문제가 있던 쿼리
CONCAT('🔍 ', s.symptom, ' → ', sc.code, '(', sc.code_value, ') → ', sc.code_value, '계통전체')

-- 해결된 쿼리  
CONCAT(s.symptom, ' -> ', sc.code, '(', sc.code_value, ')')
```

### 2. 메인 쿼리 로직 개선 ✅
```sql
-- 문제가 있을 수 있던 방식
SUBSTRING(symptom, 1, LENGTH(symptom) - 4) IN (SELECT ...)

-- 안전한 방식
EXISTS (
    SELECT 1 FROM ... 
    WHERE mytreatment.symptom = CONCAT(sc.code_value, '계통전체')
)
```

### 3. 문자 집합 통일 (필요시)
```sql
-- 모든 문자열을 utf8mb4로 변환
CONCAT(
    CONVERT(s.symptom USING utf8mb4),
    CONVERT(' -> ' USING utf8mb4),
    CONVERT(sc.code_value USING utf8mb4)
)
```

## 예방 방법

### 1. 이모지 사용 최소화
- 로그 메시지에서 이모지 대신 일반 문자 사용
- 데이터베이스 쿼리에서는 ASCII 문자만 사용

### 2. 일관된 문자 집합 사용
- 모든 테이블을 `utf8mb4` collation으로 통일
- 애플리케이션에서도 동일한 문자 집합 사용

### 3. 안전한 쿼리 패턴
```sql
-- 권장: EXISTS 사용
WHERE EXISTS (SELECT 1 FROM ... WHERE condition)

-- 주의: 복잡한 문자열 조작 최소화
WHERE SUBSTRING(...) IN (SELECT ...)
```

## 테스트 결과 확인

### 로그에서 확인할 내용
```
🚀 맞춤처방 조회 시작
   - 증상명: [안구건조]
🔍 계통전체 매칭 디버깅 결과:
   📍 안구건조 -> L(안과)
   ➡️ 예상 계통전체 처방명: 안과계통전체
🚀 맞춤처방 조회 결과 - 2건 조회됨
```

### 성공 지표
1. ✅ Collation 오류 없이 쿼리 실행
2. ✅ 디버깅 정보 정상 출력  
3. ✅ 안과/호흡기 계통전체 매칭 작동
4. ✅ 개별 증상 선택 시 계통전체 처방 표시

## 추가 확인사항

### 데이터베이스 문자 집합 확인
```sql
-- 테이블 문자 집합 확인
SHOW CREATE TABLE symptom;
SHOW CREATE TABLE mytreatment;
SHOW CREATE TABLE commcode;

-- 컬럼별 collation 확인
SELECT COLUMN_NAME, COLLATION_NAME 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_NAME IN ('symptom', 'mytreatment', 'commcode');
```

이제 안과와 호흡기에서도 계통전체 매칭이 정상 작동할 것입니다! 🚀