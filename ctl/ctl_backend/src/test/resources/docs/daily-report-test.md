# 데일리 리포트 업로드 테스트

데일리 리포트 엑셀 파싱, Delivery No dedupe, 업로드 upsert(INSERT/UPDATE) 로직과 관련 테스트 케이스를 정리한 문서입니다.

## 관련 소스

| 구분 | 경로 |
|------|------|
| 엑셀 파싱 테스트 | `src/test/java/com/ctl/daily/support/DailyReportExcelParseResultTest.java` |
| dedupe 테스트 | `src/test/java/com/ctl/daily/support/DailyReportRowSupportTest.java` |
| 서비스 테스트 | `src/test/java/com/ctl/daily/service/DailyReportServiceTest.java` |
| Mapper 테스트 | `src/test/java/com/ctl/daily/mapper/DailyReportMapperTest.java` |
| 테스트 시트 생성 | `src/test/java/com/ctl/daily/support/DailyReportExcelTestSupport.java` |
| 파싱 로직 | `src/main/java/com/ctl/daily/support/DailyReportExcelParseResult.java` |
| dedupe 로직 | `src/main/java/com/ctl/daily/support/DailyReportRowSupport.java` |
| 업로드 서비스 | `src/main/java/com/ctl/daily/service/DailyReportService.java` |
| Mapper | `src/main/java/com/ctl/daily/mapper/DailyReportMapper.java` |
| API | `src/main/java/com/ctl/daily/controller/DailyReportController.java` |

## 비즈니스 규칙 요약

### 엑셀 레이아웃

| 행 | 처리 |
|----|------|
| 1행 | 헤더 (`Delivery No`, `Line No`, `Order No`, …) |
| 2행~ | 데이터 (구분선 값은 파싱 시 스킵) |

### 업로드 upsert 규칙

1. **파일 내 Delivery No 중복** → 마지막 행만 채택
2. **DB에 동일 Delivery No 존재** → 해당 행 `UPDATE`
3. **DB에 없음** → `INSERT`
4. `uploader_id` → 로그인 사용자 `member.id`

> `delivery_no`는 UNIQUE 제약을 둘 예정이며, 이 API만 `daily_report_data`에 데이터를 넣는다는 전제입니다.

### API

| API | 설명 |
|-----|------|
| `POST /api/daily/upload/preview` | 업로드 미리보기 (중복 여부, 행 수 등) |
| `POST /api/daily/upload` | 엑셀 파싱 후 `daily_report_data` 저장 |

---

## 테스트 구조

```
daily/
├── support/
│   ├── DailyReportExcelParseResultTest   (엑셀 파싱 단위)
│   ├── DailyReportRowSupportTest         (dedupe 단위)
│   └── DailyReportExcelTestSupport       (테스트용 시트 생성)
├── service/
│   └── DailyReportServiceTest            (Mockito 서비스 단위)
└── mapper/
    └── DailyReportMapperTest             (@MybatisTest + H2)
```

### 테스트 방식

| 테스트 | 방식 | Spring / H2 |
|--------|------|-------------|
| `DailyReportExcelParseResultTest` | POI 시트 직접 생성 후 파싱 검증 | 불필요 |
| `DailyReportRowSupportTest` | 순수 Java dedupe 검증 | 불필요 |
| `DailyReportServiceTest` | Mockito로 Parser/Mapper mock | 불필요 |
| `DailyReportMapperTest` | `@MybatisTest` + H2 실제 SQL | 필요 |

---

## 테스트 케이스 상세

### 1. 엑셀 파싱 (`DailyReportExcelParseResultTest`)

#### `parse_readsRowsFromThirdLine`

샘플 시트 구조:

| 행 | Delivery No | Line No | 비고 |
|----|-------------|---------|------|
| 1 | `Delivery No` (헤더) | `Line No` | … |
| 2 | `----------` | | 구분선 |
| 3 | `815864458` | `10` | |
| 4 | `815864458` | `20` | 파일 내 중복 |
| 5 | `815833347` | `10` | |

검증 내용:

- `totalDataRows` = 3
- `deliveryNos` = `815864458`, `815864458`, `815833347`
- `duplicatedInFileDeliveryNos` = `815864458`
- 첫 행 컬럼 매핑 (`orderNo`, `materialNo`, `qty`, `unitPrice` 등) 정상

#### `parse_returnsEmptyWhenHeaderMissing`

- 1행 헤더를 `Unknown`으로 바꾸면 빈 결과 반환

---

### 2. dedupe (`DailyReportRowSupportTest`)

#### `dedupeByDeliveryNoKeepLast_keepsLastRow`

| 입력 순서 | Delivery No | Line No | 결과 |
|-----------|-------------|---------|------|
| 1 | `815864458` | `10` | |
| 2 | `815864458` | `20` | **채택** |
| 3 | `815833347` | `10` | **채택** |

→ 2건만 남고, `815864458`은 Line No `20` 유지

#### `dedupeByDeliveryNoKeepLast_skipsBlankDeliveryNo`

- Delivery No가 공백인 행은 제외

---

### 3. 서비스 (`DailyReportServiceTest`)

Mockito 기반. Parser/Mapper는 mock, `DailyReportService` 로직만 검증합니다.

#### upload

| 테스트 | 시나리오 | 기대 결과 |
|--------|----------|-----------|
| `insertsNewRows` | DB에 없는 Delivery No 2건 | `insertedCount=2`, `update` 호출 없음 |
| `updatesExistingRows` | DB에 `815864458` 존재 (id=10) | `updatedCount=1`, `lineNo=20`으로 UPDATE |
| `dedupesFileDuplicatesBeforeUpsert` | 파일 내 `815864458` 중복 + DB에 `815864458` 존재 | `815864458` → UPDATE(line 20), `815833347` → INSERT |
| `throwsWhenNoRows` | 파싱 결과 0건 | `CommonExceptions` (BLANK_FILE) |

#### previewUpload

| 테스트 | 시나리오 | 기대 결과 |
|--------|----------|-----------|
| `returnsDuplicateInfo` | 파일 내 `815864458` 중복, DB에 `815833347` 존재 | `invDuplicated=true`, 파일/DB 중복 목록 각각 반환 |

---

### 4. Mapper (`DailyReportMapperTest`)

`@MybatisTest` + `@ActiveProfiles("test")` + H2

#### `findByDeliveryNos_returnsExistingIds`

- 시드 데이터 `815864458` (id=1) 조회
- 존재하지 않는 `999999999`는 결과에 없음

#### `insertAndUpdate_dailyReportData`

- `815900001` INSERT → id 발급 확인
- 동일 `delivery_no`로 UPDATE → id 유지 확인

---

## 테스트 리소스

| 파일 | 설명 |
|------|------|
| `src/test/resources/application-test.yml` | H2 datasource, schema/data 초기화, MyBatis 설정 |
| `src/test/resources/schema-h2.sql` | H2 스키마 (`daily_report_data.delivery_no` UNIQUE 포함) |
| `src/test/resources/data-h2.sql` | 공통 회원/메뉴 테스트 데이터 |
| `src/test/resources/daily-report-data-h2.sql` | 데일리 리포트 Mapper 테스트 시드 (`815864458`) |

### `application-test.yml` (요약)

```yaml
spring:
  datasource:
    url: jdbc:h2:mem:testdb;MODE=MariaDB;...
  sql:
    init:
      schema-locations: classpath:schema-h2.sql
      data-locations: classpath:data-h2.sql

mybatis:
  mapper-locations: classpath:/mapper/**/*.xml
```

> 테스트 설정은 `application-test.yml`만 사용합니다. `@ActiveProfiles("test")`로 활성화됩니다.

---

## 실행 방법

### IntelliJ

1. `com.ctl.daily` 패키지 또는 개별 테스트 클래스 우클릭 → **Run**

### Maven

```bash
# 데일리 리포트 테스트 전체
mvn test -Dtest=com.ctl.daily.**.*Test

# 클래스별
mvn test -Dtest=DailyReportExcelParseResultTest
mvn test -Dtest=DailyReportRowSupportTest
mvn test -Dtest=DailyReportServiceTest
mvn test -Dtest=DailyReportMapperTest
```

### 특징

| 테스트 | 실행 속도 | DB 필요 |
|--------|-----------|---------|
| 파싱 / dedupe / 서비스 | 빠름 | 없음 |
| Mapper | 보통 | H2 (자동) |

---

## 향후 추가 가능한 테스트

- [ ] `DailyReportController` API 통합 테스트 (`@WebMvcTest` + multipart)
- [ ] `ExcelWorkbookReader` 실제 `.xls` / `.xlsx` 파일 읽기 테스트
- [ ] UNIQUE 위반 시 예외 처리 테스트
- [ ] preview → upload E2E 흐름 (`@SpringBootTest`)
