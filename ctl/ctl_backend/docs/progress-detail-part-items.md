# 업무 진행 상세 — `partItems` 추출 로직

`GET /api/progress/{id}/detail` 응답의 `originDataComparisons.partItems`가 **어떤 데이터를 어디서 읽어**, **어떤 규칙으로** 만들어지는지 정리한 문서입니다.

---

## 1. API에서의 위치

```
GET /api/progress/30/detail
└── data
    ├── info                    ← progress_status 요약
    ├── ruleDecisions           ← AI 룰 판정 결과
    └── originDataComparisons
        ├── invDr               ← INV ↔ DR 비교
        ├── blPlItems           ← B/L ↔ P/L 비교
        ├── invInternalSummary  ← INV 내부 합계 검증
        └── partItems           ← ★ Part Master 검증 (이 문서 주제)
```

| 항목 | 내용 |
|------|------|
| **URL** | `GET /api/progress/{id}/detail` |
| **Controller** | `WorkProgressController.getDetail()` |
| **Service** | `WorkProgressService.getDetail()` → `OriginDataComparisonQueryService.getComparisons()` |
| **Verifier** | `PartMasterOriginDataVerifier` |
| **응답 필드** | `originDataComparisons.partItems` |

`partItems`는 **DB에 저장된 값이 아니라**, 상세 조회 시점에 **실시간으로 계산**됩니다.

---

## 2. 전체 처리 흐름

```mermaid
flowchart TD
    A["GET /api/progress/{id}/detail"] --> B["WorkProgressService.getDetail()"]
    B --> C["OriginDataComparisonQueryService.getComparisons()"]

    C --> D["OriginDataSourceLoader.loadProgressCase(id)"]
    D --> E["progress_status 조회<br/>invoice_no, bl_no, company_id"]

    C --> F["OriginDataSourceLoader.load(progressCase)"]
    F --> G["invoice_ocr + material 라인"]
    F --> H["daily_report_data"]
    F --> I["part_master (업체+품번)"]

    C --> J["OriginDataVerifierRegistry.verifyAll()"]
    J --> K["PartMasterOriginDataVerifier.verify()"]

    K --> L["material_no별 hs_code + new_hs 2행 생성"]
    L --> M["OriginDataComparisonResponseMapper.mapItems()"]
    M --> N["partItems JSON 응답"]
```

### 호출 체인 (코드)

```
WorkProgressController.getDetail(id)
  → WorkProgressService.getDetail(id)
      → originDataComparisonQueryService.getComparisons(progressStatusId)
          → originDataSourceLoader.loadProgressCase(id)
          → originDataSourceLoader.load(progressCase)
          → originDataVerifierRegistry.verifyAll(sources)
              → PartMasterOriginDataVerifier.verify(sources)   // PART 타입
          → originDataComparisonResponseMapper.toRes(bundle)
              → .partItems(mapItems(bundle.outcomeOf(PART)))
```

---

## 3. 1단계 — 소스 데이터 로드

`OriginDataSourceLoader.load(ProgressCase)`가 비교에 필요한 테이블을 한 번에 읽습니다.

### 3.1 progress_status (기준 케이스)

| 컬럼 | 용도 |
|------|------|
| `invoice_no` | Invoice OCR·DR·P/L 조회 키 |
| `bill_of_landing_number` | B/L·DR(track_number) 보조 조회 |
| `company_id` | **Part Master 조회에 필수**. `null`이면 `partItems = []` |

### 3.2 Invoice 라인 (`invoiceLines`)

```sql
-- OriginDataComparisonMapper.findInvoiceOcrByInvoiceNo
SELECT io.invoice_no, iom.material_no, iom.line_no, iom.hs_code, ...
FROM invoice_ocr io
INNER JOIN invoice_ocr_material iom ON iom.invoice_ocr_id = io.id
WHERE io.invoice_no = #{invoiceNo}
```

- **품번(`material_no`) 단위**로 라인이 나옵니다.
- `hs_code`는 **품목 라인**(`invoice_ocr_material.hs_code`)에서 가져옵니다.

### 3.3 Daily Report (`dailyReportLines`)

```sql
-- delivery_no = invoice_no 우선
SELECT ... hts, material_no, line_no, ...
FROM daily_report_data
WHERE delivery_no = #{invoiceNo}

-- track_number = bl_no 보조 (중복 제거 병합)
WHERE track_number = #{blNo}
```

Invoice 라인과 DR 라인 매칭:

- `delivery_no` + `line_no` 복합키 (`OriginDataSources.findDailyReportLine()`)
- Invoice 라인의 `invoiceNo` + `lineNo`로 DR 한 건을 찾음

### 3.4 Part Master (`partMasterByMaterialNumber`)

```sql
-- progress_status.company_id + invoice 품번 목록
SELECT material_number, hs, ...
FROM part_master
WHERE company_id = #{companyId}
  AND material_number IN (...)
```

- Invoice 라인에서 추출한 **고유 material_no** 목록으로 일괄 조회
- `Map<materialNo, PartMaster>` 형태로 Verifier에 전달

---

## 4. 2단계 — Part 검증 (`PartMasterOriginDataVerifier`)

핵심 클래스: `com.ctl.progress.comparison.verifier.PartMasterOriginDataVerifier`

### 4.1 선행 조건

```java
if (sources.getProgressCase().getCompanyId() == null) {
    return OriginDataComparisonOutcome.builder().items(List.of()).build();
}
```

**`company_id`가 없으면 Part 검증 자체를 하지 않고 빈 배열**을 반환합니다.

### 4.2 반복 단위 — material_no

```java
for (InvoiceOcr invoiceLine : sources.invoiceLines()) {
    String materialNo = invoiceLine.getMaterialNo();
    // material_no 없거나, 이미 처리한 품번이면 skip
    if (materialNo == null || materialNo.isBlank() || !processedMaterials.add(materialNo.trim())) {
        continue;
    }

    Optional<DailyReportData> dailyLine = sources.findDailyReportLine(invoiceLine);
    PartMaster partMaster = sources.partMasterByMaterialNumber().get(materialNo.trim());

    rows.add(buildHsCodeRow(dailyLine, partMaster));      // hs_code 1행
    rows.add(buildNewHsRow(invoiceLine, partMaster));     // new_hs 1행
}
```

| 규칙 | 설명 |
|------|------|
| 기준 루프 | `invoice_ocr` + `invoice_ocr_material` 조인 결과 (Invoice 라인) |
| 품번 중복 | 같은 `material_no`는 **1번만** 처리 (`LinkedHashSet`) |
| 품번당 행 수 | **항상 2행** — `hs_code` + `new_hs` |

예: Invoice에 품번 3개 → `partItems` **6행**  
예: Invoice에 품번 1개 → `partItems` **2행** (사용자 예시와 동일)

---

## 5. 3단계 — 행별 필드 생성 규칙

### 5.1 `hs_code` 행 — DR HTS vs Part Master HS

**비교 대상**

| 구분 | DB 출처 | 응답 필드 |
|------|---------|-----------|
| 좌측 (현재) | `daily_report_data.hts` (해당 Invoice 라인과 매칭된 DR) | `leftValue`, `currentValue` |
| Master | `part_master.hs` (해당 품번) | `masterValue` |

**코드**

```java
String drHs = dailyLine.map(DailyReportData::getHts).orElse(null);
String masterHs = partMaster != null ? partMaster.getHs() : null;

matched = fieldEquivalencePolicy.equivalentText(drHs, masterHs);
```

**일치 판정 (`FieldEquivalencePolicy.equivalentText`)**

- 양쪽 모두 **null이 아니어야** 비교
- `trim()` + **대소문자 무시** 후 문자열 일치
- **한쪽이라도 null이면 `matched = false`**

**응답 필드 매핑**

| JSON 필드 | 값 |
|-----------|-----|
| `fieldKey` | `"hs_code"` |
| `fieldLabel` | `"HS Code"` |
| `leftValue` / `currentValue` | DR `hts` (없으면 `null`) |
| `rightValue` | **사용 안 함** (`null`) — Part 탭은 좌우 비교가 아닌 Master 비교 |
| `masterFieldLabel` | `"HS Code"` |
| `masterValue` | `part_master.hs` (없으면 `null`) |
| `masterStatus` | **설정 안 함** (`null`) |

---

### 5.2 `new_hs` 행 — Invoice HS vs Part Master HS

**비교 대상**

| 구분 | DB 출처 | 응답 필드 |
|------|---------|-----------|
| 좌측 (현재) | `invoice_ocr_material.hs_code` | `leftValue`, `currentValue` |
| Master | `part_master.hs` | `masterValue` |

#### Case A — Part Master **미등록** (`partMaster == null`)

```java
matched = true;   // ★ 신규 세번은 일치로 간주
masterValue = null;
masterStatus = UNREGISTERED;
```

#### Case B — Part Master **등록됨**

```java
matched = equivalentText(invoiceHs, partMaster.getHs());
masterValue = partMaster.getHs();
masterStatus = REGISTERED;
```

**응답 필드 매핑**

| JSON 필드 | 값 |
|-----------|-----|
| `fieldKey` | `"new_hs"` |
| `fieldLabel` | `"신규 세번"` |
| `leftValue` / `currentValue` | Invoice `hs_code` |
| `masterFieldLabel` | `"Master"` |
| `masterValue` | `part_master.hs` 또는 `null` |
| `masterStatus` | `REGISTERED` / `UNREGISTERED` |

---

## 6. 사용자 예시 JSON 해석

요청: `GET /api/progress/30/detail`  
응답 일부:

```json
"partItems": [
  {
    "fieldKey": "hs_code",
    "fieldLabel": "HS Code",
    "matched": false,
    "leftValue": "HTS-112",
    "rightValue": null,
    "currentValue": "HTS-112",
    "masterFieldLabel": "HS Code",
    "masterValue": null,
    "masterStatus": null
  },
  {
    "fieldKey": "new_hs",
    "fieldLabel": "신규 세번",
    "matched": true,
    "leftValue": "8484100000",
    "rightValue": null,
    "currentValue": "8484100000",
    "masterFieldLabel": "Master",
    "masterValue": null,
    "masterStatus": "UNREGISTERED"
  }
]
```

### 이 응답이 의미하는 것

**전제:** Invoice에 **품번 1개**만 있어서 행이 2개입니다.

#### `hs_code` 행 (`matched: false`)

```
DR hts (leftValue)     = "HTS-112"    ← daily_report_data.hts
Part Master hs         = null         ← 해당 품번이 part_master에 없거나 hs 컬럼 null

equivalentText("HTS-112", null) → false
```

- DR에는 HTS 값이 있지만, Master HS가 없어 **불일치**
- 또는 Master에 품번은 있어도 `hs`가 비어 있으면 동일하게 `false`

#### `new_hs` 행 (`matched: true`, `UNREGISTERED`)

```
Invoice hs_code        = "8484100000"
Part Master            = 없음 (해당 material_no 미등록)

→ Master 미등록이므로 matched = true (신규 세번으로 통과)
→ masterStatus = UNREGISTERED
```

- Invoice에는 HS `8484100000`이 있음
- Part Master에 해당 품번이 **아직 없음** → 화면에서 "신규 세번" 배지 표시용

---

## 7. 4단계 — API 응답 DTO 변환

`OriginDataComparisonResponseMapper.mapItem(ComparisonRow)`:

```java
WorkProgressOriginDataComparisonItemRes.builder()
    .fieldKey(row.getFieldKey())
    .fieldLabel(row.getFieldLabel())
    .matched(row.isMatched())
    .leftValue(row.getLeftValue())
    .rightValue(row.getRightValue())           // Part 탭에서는 보통 null
    .rightSourceLabel(row.getRightSourceLabel()) // Part 탭에서는 보통 null
    .rightFieldLabel(row.getRightFieldLabel())   // Part 탭에서는 보통 null
    .currentValue(row.getLeftValue())          // leftValue와 동일
    .masterFieldLabel(row.getMasterFieldLabel())
    .masterValue(row.getMasterValue())
    .masterStatus(row.getMasterStatus())
    .build();
```

Part 탭은 **INV↔DR**처럼 `rightValue` / `rightSourceLabel`을 쓰지 않고,  
**`masterValue` / `masterStatus`** 로 Master와의 관계를 표현합니다.

---

## 8. `partItems` vs 다른 비교 탭

| 탭 | 응답 필드 | 비교 방식 | 좌측 출처 | 우측/Master |
|----|-----------|-----------|-----------|-------------|
| INV ↔ DR | `invDr.headerItems`, `materialLines` | 좌 ↔ 우 | Invoice OCR | Daily Report |
| B/L ↔ P/L | `blPlItems` | 좌 ↔ 우 | B/L OCR | P/L OCR 합산 |
| INV 내부 | `invInternalSummary` | 합계 검증 | 라인 금액 합 | invoice_total |
| **Part** | **`partItems`** | **현재값 ↔ Master** | DR hts / Invoice hs | **part_master.hs** |

---

## 9. 데이터 관계도

```mermaid
erDiagram
    progress_status ||--o{ invoice_ocr : "invoice_no"
    invoice_ocr ||--|{ invoice_ocr_material : "invoice_ocr_id"
    progress_status }o--|| company : "company_id"
    company ||--o{ part_master : "company_id"
    daily_report_data }o--o| invoice_ocr_material : "delivery_no+line_no"

    progress_status {
        bigint id PK
        string invoice_no
        bigint company_id
    }

    invoice_ocr_material {
        string material_no
        string hs_code
        string line_no
    }

    daily_report_data {
        string delivery_no
        string line_no
        string hts
        string material_no
    }

    part_master {
        string material_number
        string hs
    }
```

**Part 검증에 쓰이는 연결**

1. `progress_status.invoice_no` → Invoice 라인 목록
2. Invoice `material_no` + `line_no` → DR `delivery_no` + `line_no` (hts)
3. Invoice `material_no` + `progress_status.company_id` → `part_master` (hs)

---

## 10. 시나리오별 결과 예시

### 시나리오 A — 품번 등록됨, DR·INV·Master HS 모두 일치

| 품번 | DR hts | Invoice hs | Master hs | hs_code | new_hs |
|------|--------|------------|-----------|---------|--------|
| MAT-001 | 8471.30 | 8471.30 | 8471.30 | ✓ matched | ✓ REGISTERED |

### 시나리오 B — 품번 미등록 (사용자 예시와 유사)

| 품번 | DR hts | Invoice hs | Master | hs_code | new_hs |
|------|--------|------------|--------|---------|--------|
| MAT-X | HTS-112 | 8484100000 | 없음 | ✗ (DR vs null) | ✓ UNREGISTERED |

### 시나리오 C — company_id 없음

```json
"partItems": []
```

### 시나리오 D — Invoice 품번 2개

```json
"partItems": [
  { "fieldKey": "hs_code", ... },   // 품번1
  { "fieldKey": "new_hs", ... },    // 품번1
  { "fieldKey": "hs_code", ... },   // 품번2
  { "fieldKey": "new_hs", ... }     // 품번2
]
```

---

## 11. 주요 클래스 / 파일

| 구분 | 클래스 | 역할 |
|------|--------|------|
| API | `WorkProgressController` | `GET /{id}/detail` |
| 조립 | `WorkProgressService` | info + ruleDecisions + originDataComparisons |
| 유스케이스 | `OriginDataComparisonQueryService` | 비교 오케스트레이션 |
| 로더 | `OriginDataSourceLoader` | progress·OCR·DR·Part Master 로드 |
| 검증 | `PartMasterOriginDataVerifier` | **partItems 행 생성** |
| 정책 | `FieldEquivalencePolicy` | 문자열/숫자 일치 판정 |
| 매퍼 | `OriginDataComparisonResponseMapper` | `ComparisonRow` → API DTO |
| Mapper XML | `OriginDataComparison.xml` | SQL 조회 |
| DTO | `WorkProgressOriginDataComparisonItemRes` | `partItems` 한 행 스키마 |

---

## 12. 프론트엔드 참고

- 화면: `work-process-status/detail` — `CompareOriginData.tsx`
- `partItems`는 `currentValue`(= `leftValue`)와 `masterValue`를 나란히 표시
- `masterStatus === "UNREGISTERED"` → 신규 세번 배지
- `matched === false` → 불일치 강조 (hs_code 불일치, 또는 REGISTERED인데 Invoice HS ≠ Master HS)

---

## 13. 관련 문서

- 전체 원본 데이터 비교 4탭: [`origin-data-comparison-flow.md`](./origin-data-comparison-flow.md)
- 선적 서류 업로드 후 progress 생성: [`shipping-document-upload-flow.md`](./shipping-document-upload-flow.md)

---

*문서 기준: `ctl_backend` 현재 구현 (`PartMasterOriginDataVerifier`, `OriginDataSourceLoader`).*
