# 원본 데이터 비교 조회 동작 흐름

`GET /api/progress/{id}/detail` 응답의 `originDataComparisons` 를 만드는  
`OriginDataComparisonQueryService.getComparisons(progressStatusId)` 의 처리 흐름을 정리한 문서입니다.

---

## 1. API 진입점

```
GET /api/progress/{id}/detail
  └─ WorkProgressController.getDetail(id)
       └─ WorkProgressService.getDetail(progressStatusId)
            ├─ info          ← workProgressMapper.findDetailInfoById
            ├─ ruleDecisions ← buildRuleDecisions
            └─ originDataComparisons
                 └─ OriginDataComparisonQueryService.getComparisons(progressStatusId)  ★
```

핵심 코드:

```java
// WorkProgressService.java
return WorkProgressDetailRes.builder()
        .info(info)
        .ruleDecisions(buildRuleDecisions(progressStatusId))
        .originDataComparisons(originDataComparisonQueryService.getComparisons(progressStatusId))
        .build();
```

---

## 2. 전체 처리 흐름 (3단계)

```mermaid
flowchart TD
    A[getComparisons progressStatusId] --> B[1. ProgressCase 로드]
    B --> C[2. OriginDataSources 로드]
    C --> D[3. verifyAll — 4개 Verifier 실행]
    D --> E[4. ResponseMapper → WorkProgressOriginDataComparisonRes]

    B --> B1[(progress_status)]
    C --> C1[(invoice_ocr)]
    C --> C2[(bill_of_landing_ocr)]
    C --> C3[(packing_list_ocr)]
    C --> C4[(daily_report_data)]
    C --> C5[(part_master)]

    D --> D1[InvDrOriginDataVerifier]
    D --> D2[BlPlOriginDataVerifier]
    D --> D3[InvInternalOriginDataVerifier]
    D --> D4[PartMasterOriginDataVerifier]
```

```java
// OriginDataComparisonQueryService.java
public WorkProgressOriginDataComparisonRes getComparisons(Long progressStatusId) {
    ProgressCase progressCase = originDataSourceLoader.loadProgressCase(progressStatusId);
    OriginDataSources sources = originDataSourceLoader.load(progressCase);
    return originDataComparisonResponseMapper.toRes(
            originDataVerifierRegistry.verifyAll(sources)
    );
}
```

| 단계 | 담당 클래스 | 역할 |
|------|------------|------|
| 1 | `OriginDataSourceLoader` | `progress_status`에서 invoiceNo, blNo, companyId 조회 |
| 2 | `OriginDataSourceLoader` | 연관 OCR·DR·Part Master 데이터 일괄 로드 |
| 3 | `OriginDataVerifierRegistry` | 4종 비교 Verifier 실행 |
| 4 | `OriginDataComparisonResponseMapper` | 도메인 결과 → API DTO 변환 |

---

## 3. 1단계 — ProgressCase 로드

`progress_status.id` 로 비교의 **기준 키**를 가져옵니다.

```sql
-- OriginDataComparisonMapper.findProgressCaseById
SELECT id, invoice_no, bill_of_landing_number, company_id
FROM progress_status
WHERE id = #{id}
```

**예시**

| id | invoice_no | bill_of_landing_number | company_id |
|----|------------|------------------------|------------|
| 1 | INV-TEST-001 | BL-TEST-001 | 1 |

→ `ProgressCase` 객체로 매핑됩니다.  
존재하지 않으면 `DATA_NOT_FOUND` 예외.

---

## 4. 2단계 — OriginDataSources 로드

`ProgressCase`의 `invoiceNo`, `blNo`, `companyId`를 이용해 비교에 필요한 **원본 데이터 묶음**을 만듭니다.

### 4.1 조회 테이블 및 조건

| 필드 | 조회 SQL | 조건 |
|------|---------|------|
| `invoiceLines` | `findInvoiceOcrByInvoiceNo` | `invoice_no = progressCase.invoiceNo` |
| `billOfLanding` | `findBillOfLandingOcrByBlNo` | `bl_no = progressCase.billOfLandingNumber` |
| `packingLists` | `findPackingListOcrByInvoiceNo` | `invoice_no = progressCase.invoiceNo` |
| `dailyReportLines` | `findDailyReportByDeliveryNo` + `findDailyReportByTrackNumber` | `delivery_no = invoiceNo` **또는** `track_number = B/L No.` (병합) |
| `partMasterByMaterialNumber` | `findPartMastersByCompanyIdAndMaterialNumbers` | `company_id` + invoice 라인의 `material_no` 목록 |

> **Daily Report 조회**  
> DR은 **`delivery_no = invoiceNo`** 와 **`track_number = B/L No.`** 두 조건으로 조회해 병합합니다.  
> (룰 판정은 delivery_no 기준이었는데, 비교만 track_number였을 때 DR이 비어 rightValue가 null이 되는 문제 방지)  
> 라인 매칭은 병합된 DR 목록에서 **`delivery_no + line_no`** 복합키로 수행 (`10` ↔ `10.0` 숫자 형식도 동일 처리).

### 4.2 Part Master 로딩

1. `invoice_ocr`에서 `material_no` 목록을 distinct 수집
2. `company_id`가 있고 material 목록이 비어 있지 않을 때만 `part_master` 조회
3. `material_number` → `PartMaster` Map으로 보관

### 4.3 예시 데이터 (테스트 시드 기준)

**progress_status**

```
invoice_no = INV-TEST-001
bill_of_landing_number = BL-TEST-001
company_id = 1
```

**invoice_ocr** (2라인)

| line_no | material_no | qty | unit_price | extended_price | invoice_total | hs_code | coo |
|---------|-------------|-----|------------|------------------|-----------|---------|
| 10 | MAT-001 | 10 | 100.00 | 1000.00 | 1500.00 | 8471.30 | KR |
| 20 | MAT-002 | 5 | 100.00 | 500.00 | 1500.00 | 8471.41 | US |

**bill_of_landing_ocr**

```
pieces = 75
```

**packing_list_ocr** (2건 → 합산)

```
pieces = 40
pieces = 35
→ sum = 75
```

**daily_report_data** (track_number = BL-TEST-001)

| material_no | delivery_no | qty | extended_price | hts |
|-------------|-------------|-----|----------------|-----|
| MAT-001 | INV-TEST-001 | 10 | 1000.00 | 8471.30 |
| MAT-002 | INV-TEST-001 | 5 | 500.00 | 8471.41 |

**part_master** (company_id = 1)

| material_number | hs |
|-----------------|-----|
| MAT-001 | 8471.30 |

(MAT-002는 master 미등록)

---

## 5. 3단계 — verifyAll (4개 Verifier)

`OriginDataVerifierRegistry`가 Spring에 등록된 4개 `OriginDataVerifier`를 **전부** 실행합니다.

```java
for (OriginDataVerifier verifier : verifiers) {
    outcomes.put(verifier.supports(), verifier.verify(sources));
}
```

| Type | Verifier | 화면 탭 |
|------|----------|---------|
| `INV_DR` | `InvDrOriginDataVerifier` | INV ↔ DR |
| `BL_PL` | `BlPlOriginDataVerifier` | B/L ↔ P/L |
| `INV_INTERNAL` | `InvInternalOriginDataVerifier` | INV 내부 |
| `PART` | `PartMasterOriginDataVerifier` | Part 검증 |

---

### 5.1 INV ↔ DR (`InvDrOriginDataVerifier`)

**좌측**: Invoice OCR (`invoice_ocr`)  
**우측**: Daily Report (`daily_report_data`, `track_number = B/L No.`)

비교 항목:

1. **헤더 1행** — `delivery_match`
   - 좌: `progressCase.invoiceNo`
   - 우: DR 첫 라인의 `delivery_no`
2. **라인별** (invoice 라인마다 `invoiceNo + lineNo`로 DR 매칭 — DR의 `delivery_no` + `line_no`)
   - Material No., Qty, UOM, Unit Price, Extended Price, COO
3. **푸터 1행** — `invoice_total`
   - 좌: invoice 첫 라인의 `invoice_total`
   - 우: DR `extended_price` 합계

**Extended Price 계산 (Invoice 측)**

```
extended_price 컬럼 값이 있으면 → 그 값 사용
없으면 → quantity × unit_price
```

**예시 (MAT-001 라인)**

| fieldKey | left (INV) | right (DR) | matched |
|----------|------------|------------|---------|
| delivery_match | INV-TEST-001 | INV-TEST-001 | true |
| material_no | MAT-001 | MAT-001 | true |
| quantity | 10 | 10 | true |
| extended_price | 1000 | 1000 | true |
| invoice_total | 1500 | 1500 (1000+500) | true |

---

### 5.2 B/L ↔ P/L (`BlPlOriginDataVerifier`)

**좌측**: B/L OCR `pieces`  
**우측**: 동일 invoice의 P/L `pieces` **합산**

**예시**

```
B/L pieces     = 75
P/L pieces sum = 40 + 35 = 75
→ matched = true
```

P/L이 여러 건(`packing_list_ocr` 다중 row)이면 `OriginDataSources.sumPackingListPieces()`로 합산합니다.

---

### 5.3 INV 내부 (`InvInternalOriginDataVerifier`)

Invoice 라인 금액 합계와 **Invoice Total** 일치 여부만 검증합니다. (행 목록이 아닌 **summary** 반환)

```
각 라인 금액 = quantity × unit_price
lineSum = Σ(각 라인 금액)
invoiceTotal = invoice_ocr 첫 라인의 invoice_total
matched = (lineSum == invoiceTotal)
```

**예시**

```
Line 1: 10 × 100 = 1000
Line 2: 5 × 100 = 500
lineSum = 1500
invoiceTotal = 1500
→ matched = true
detailText = "Line 1: $1000 + Line 2: $500 = $1500"
```

응답 필드: `invInternalSummary` (title, detailText, lineSum, invoiceTotal, matched)

---

### 5.4 Part 검증 (`PartMasterOriginDataVerifier`)

**material_no 기준** (invoice 라인 중복 material은 1회만 처리)

| fieldKey | 좌측 | 우측 (Master) | 설명 |
|----------|------|---------------|------|
| `hs_code` | DR `hts` | part_master `hs` | DR HTS ↔ Master HS |
| `new_hs` | Invoice `hs_code` | part_master `hs` | Invoice HS ↔ Master HS |

**Master 미등록 시 (`new_hs`)**

```
matched = true  (신규 세번으로 간주)
masterStatus = UNREGISTERED
```

**Master 등록 시**

```
matched = (invoice hs_code == part_master.hs)
masterStatus = REGISTERED
```

**예시 (시드 데이터)**

| material | hs_code 행 (DR vs Master) | new_hs 행 (INV vs Master) |
|----------|----------------------------|---------------------------|
| MAT-001 | 8471.30 vs 8471.30 ✓ | 8471.30 vs 8471.30 ✓ REGISTERED |
| MAT-002 | 8471.41 vs null ✗ | 8471.41 vs null ✓ UNREGISTERED |

`company_id`가 null이면 Part 탭은 **빈 배열**을 반환합니다.

---

## 6. 4단계 — API 응답 매핑

`OriginDataComparisonResponseMapper.toRes()` 가 Verifier 결과를 DTO로 변환합니다.

```java
WorkProgressOriginDataComparisonRes.builder()
    .invDrItems(...)           // INV ↔ DR 행 목록
    .blPlItems(...)            // B/L ↔ P/L 행 목록
    .invInternalSummary(...)   // INV 내부 summary (행 목록 아님)
    .partItems(...)            // Part 검증 행 목록
    .build();
```

### 응답 JSON 예시 (일부)

```json
{
  "originDataComparisons": {
    "invDrItems": [
      {
        "fieldKey": "delivery_match",
        "fieldLabel": "Invoice No.",
        "matched": true,
        "leftValue": "INV-TEST-001",
        "rightValue": "INV-TEST-001",
        "rightSourceLabel": "Daily Report"
      },
      {
        "fieldKey": "material_no",
        "fieldLabel": "Material No.",
        "matched": true,
        "leftValue": "MAT-001",
        "rightValue": "MAT-001",
        "rightSourceLabel": "Daily Report"
      }
    ],
    "blPlItems": [
      {
        "fieldKey": "pieces",
        "fieldLabel": "Pieces",
        "matched": true,
        "leftValue": "75",
        "rightValue": "75",
        "rightFieldLabel": "P/L (합산)"
      }
    ],
    "invInternalSummary": {
      "matched": true,
      "title": "각 라인 금액 합 = Invoice Total",
      "detailText": "Line 1: $1000 + Line 2: $500 = $1500",
      "lineSum": 1500,
      "invoiceTotal": 1500
    },
    "partItems": [
      {
        "fieldKey": "hs_code",
        "fieldLabel": "HS Code",
        "matched": true,
        "leftValue": "8471.30",
        "masterFieldLabel": "HS Code",
        "masterValue": "8471.30"
      },
      {
        "fieldKey": "new_hs",
        "fieldLabel": "신규 세번",
        "matched": true,
        "leftValue": "8471.41",
        "masterFieldLabel": "Master",
        "masterValue": null,
        "masterStatus": "UNREGISTERED"
      }
    ]
  }
}
```

---

## 7. 일치 판정 규칙 (`FieldEquivalencePolicy`)

모든 Verifier가 공통으로 사용합니다.

| 메서드 | 규칙 | 사용처 |
|--------|------|--------|
| `equivalentText` | trim + 대소문자 무시 | Material No., UOM, COO, HS Code 등 |
| `equivalentNumeric` | `$`, `,` 제거 후 BigDecimal 비교 | Qty, Price, Pieces, Invoice Total |
| `parseDecimal` / `formatDecimal` | 숫자 파싱·표시 | extended_price, 합산 등 |

**예시**

```
"100.00"  ↔  "100"     → matched (numeric)
"EA"      ↔  "ea"      → matched (text)
null      ↔  null      → matched
"75"      ↔  "80"      → unmatched
```

---

## 8. 데이터가 없을 때 동작

| 상황 | 동작 |
|------|------|
| `progress_status` 없음 | `DATA_NOT_FOUND` |
| invoice_ocr 없음 | INV 관련 Verifier는 빈/부분 결과 |
| bill_of_landing_ocr 없음 | BL_PL leftValue null, matched false 가능 |
| packing_list_ocr 없음 | BL_PL rightValue null |
| daily_report_data 없음 | INV_DR·Part의 DR 측 값 null → 대부분 unmatched |
| part_master 없음 | Part `new_hs`는 UNREGISTERED, matched=true |

비교는 **실시간 계산**입니다. 별도 비교 결과 테이블에 저장하지 않으며, 매 상세 조회마다 DB에서 소스를 읽어 Verifier가 다시 실행됩니다.

---

## 9. 관련 클래스 위치

```
com.ctl.progress.service
  └─ OriginDataComparisonQueryService      ← 유스케이스 진입

com.ctl.progress.comparison.query
  └─ OriginDataSourceLoader                ← DB 로드

com.ctl.progress.comparison.verifier
  ├─ OriginDataVerifierRegistry
  ├─ InvDrOriginDataVerifier
  ├─ BlPlOriginDataVerifier
  ├─ InvInternalOriginDataVerifier
  └─ PartMasterOriginDataVerifier

com.ctl.progress.comparison
  └─ OriginDataComparisonResponseMapper    ← DTO 변환

com.ctl.progress.comparison.domain
  ├─ ProgressCase
  ├─ OriginDataSources
  ├─ ComparisonRow
  └─ OriginDataComparisonOutcome

resources/mapper/progress/
  └─ OriginDataComparison.xml              ← MyBatis SQL
```

---

## 10. 요약

1. `progress_status.id` → **invoiceNo + blNo + companyId** 확보
2. OCR·DR·Part Master를 **한 번에 로드**해 `OriginDataSources` 구성
3. **4종 Verifier**가 각 탭 비교 수행 (저장 없음, 조회 시마다 계산)
4. 결과를 `originDataComparisons` 로 내려 UI에서 탭별 표시

핵심 연결 키:

- Invoice OCR ↔ DR: **`delivery_no`(= invoiceNo) + `line_no`**
- DR 조회: **`track_number = B/L No.`** (건 단위 로드 후 라인은 복합키로 매칭)
- B/L ↔ P/L: **`pieces` vs P/L pieces 합**
- Part Master: **`company_id + material_no`**
