# 계통전체 매칭 문제 해결 가이드

## 문제 상황
- **두통**, **순환기**: 계통전체 매칭 정상 작동 ✅
- **안과**, **호흡기**: 계통전체 매칭 작동 안 함 ❌

## 원인 분석

### 1. 데이터베이스 컬럼명 오류 (해결됨)
- **문제**: `symptom_category_code` → `symp_catecode`로 수정
- **해결**: 쿼리에서 올바른 컬럼명 사용

### 2. 계통 코드 매핑 확인 필요
안과(L)와 호흡기(C) 계통의 증상 데이터가 올바르게 저장되어 있는지 확인:

```sql
-- 안과 계통 증상 확인
SELECT s.symptom, s.symp_catecode, sc.code_value 
FROM symptom s 
INNER JOIN commcode sc ON s.symp_catecode = sc.code 
WHERE sc.category = 'SC' 
AND sc.code = 'L'  -- 안과
AND s.school_oid = [학교OID];

-- 호흡기 계통 증상 확인  
SELECT s.symptom, s.symp_catecode, sc.code_value 
FROM symptom s 
INNER JOIN commcode sc ON s.symp_catecode = sc.code 
WHERE sc.category = 'SC' 
AND sc.code = 'C'  -- 호흡기
AND s.school_oid = [학교OID];
```

### 3. 맞춤처방 등록 상태 확인
"안과계통전체", "호흡기계통전체" 처방이 올바르게 등록되어 있는지 확인:

```sql
-- 계통전체 처방 확인
SELECT * FROM mytreatment 
WHERE school_oid = [학교OID]
AND symptom LIKE '%계통전체'
AND dbsts = 'A';
```

## 해결 방법

### 1. 쿼리 로직 개선 (완료)
```sql
-- 기존: 정확한 문자열 매칭
symptom IN (CONCAT(sc.code_value, '계통전체'))

-- 개선: 패턴 매칭 + 부분 문자열 비교
symptom LIKE '%계통전체'
AND SUBSTRING(symptom, 1, LENGTH(symptom) - 4) IN (
    SELECT DISTINCT sc.code_value FROM ...
)
```

### 2. 디버깅 로그 추가 (완료)
```java
log.info("🚀 맞춤처방 조회 시작");
log.info("   - 증상명: {}", symptomNameList);
log.info("🔍 계통전체 매칭 디버깅:");
```

## 테스트 방법

### 1. 로그 확인
백엔드 로그에서 다음 정보 확인:
```
🚀 맞춤처방 조회 시작
   - 증상명: [안구건조]
🔍 계통전체 매칭 디버깅:
   🔍 안구건조 → L(안과) → 안과계통전체
🚀 맞춤처방 조회 결과 - 2건 조회됨
   📋 맞춤처방: [Z] - [안과계통전체test]
```

### 2. 단계별 테스트
1. **맞춤처방 등록**: "안과계통전체" 증상으로 처방 등록
2. **개별 증상 선택**: 안과 계열 개별 증상 선택 (안구건조, 결막염 등)
3. **처치 및 처방**: "안과계통전체" 처방이 나타나는지 확인

## 예상되는 추가 문제

### 1. 증상 데이터 누락
특정 학교에 안과/호흡기 계통 증상이 등록되지 않은 경우

### 2. 계통 코드 불일치
`symptom.symp_catecode`와 `commcode.code` 매핑 오류

### 3. 맞춤처방 명명 규칙
"안과계통전체" 대신 "안과전체" 등 다른 이름으로 등록된 경우

## 해결 우선순위
1. ✅ 쿼리 로직 수정 (완료)
2. ✅ 디버깅 로그 추가 (완료) 
3. 🔄 백엔드 재시작 및 테스트
4. 🔄 로그 분석 및 추가 문제 해결