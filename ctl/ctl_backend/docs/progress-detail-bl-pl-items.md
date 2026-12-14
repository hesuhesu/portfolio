# 업무 진행 상세 — `blPlItems` 추출 로직

`GET /api/progress/{id}/detail` 응답의 `originDataComparisons.blPlItems`가 **어떤 데이터를 어디서 읽어**, **어떤 규칙으로** 만들어지는지 정리한 문서입니다.

---

## 1. API에서의 위치

```
GET /api/progress/30/detail
└── data
    └── originDataComparisons
        ├── invDr
        ├── blPlItems           ← ★ B/L ↔ P/L 비교 (이 문서 주제)
        ├── invInternalSummary
        └── partItems
```

| 항목 | 내용 |
|------|------|
| **URL** | `GET /api/progress/{id}/detail` |
| **Verifier** | `BlPlOriginDataVerifier` |
| **비교 타입** | `OriginDataComparisonType.BL_PL` |
| **응답 필드** | `originDataComparisons.blPlItems` |

`blPlItems`는 DB에 저장된 값이 아니라, **상세 조회 시점에 실시간 계산**됩니다.

**항상 1행만** 반환합니다 (`fieldKey: "pieces"`).

---

## 2. 한 줄 요약

> **B/L OCR의 `pieces`** 와, 같은 Invoice에 연결된 **P/L OCR `pieces` 합계**가 숫자로 같으면 `matched: true`.

| 응답 필드 | 의미 | DB 출처 |
|-----------|------|---------|
| `leftValue` / `currentValue` | B/L Pieces | `bill_of_landing_ocr.pieces` |
| `rightValue` | P/L Pieces 합산 | `packing_list_ocr.pieces` (여러 건이면 합) |
| `rightFieldLabel` | 우측 라벨 | 고정값 `"P/L (합산)"` |
| `matched` | 일치 여부 | 숫자 비교 결과 |

Part 탭과 달리 `masterValue`, `masterStatus`는 **사용하지 않아 항상 `null`** 입니다.

---

## 3. 전체 처리 흐름

```mermaid
flowchart TD
    A["GET /api/progress/{id}/detail"] --> B["OriginDataComparisonQueryService.getComparisons()"]

    B --> C["progress_status 조회"]
    C --> D["invoice_no, bill_of_landing_number"]

    B --> E["B/L OCR 조회"]
    E --> F["bill_of_landing_ocr<br/>WHERE bl_no = progress.bill_of_landing_number"]

    B --> G["P/L OCR 조회"]
    G --> H["packing_list_ocr<br/>WHERE invoice_no = progress.invoice_no"]

    B --> I["BlPlOriginDataVerifier.verify()"]
    I --> J["leftValue = B/L pieces"]
    I --> K["rightValue = Σ P/L pieces"]
    I --> L["matched = equivalentNumeric(left, right)"]

    L --> M["blPlItems 1행 JSON"]
```

### 호출 체인

```
WorkProgressService.getDetail(id)
  → OriginDataComparisonQueryService.getComparisons(id)
      → OriginDataSourceLoader.load(progressCase)
      → OriginDataVerifierRegistry.verifyAll(sources)
          → BlPlOriginDataVerifier.verify(sources)
      → OriginDataComparisonResponseMapper.toRes()
          → .blPlItems(mapItems(bundle.outcomeOf(BL_PL)))
```

---

## 4. 1단계 — 소스 데이터 로드

`OriginDataSourceLoader.load(ProgressCase)`에서 B/L·P/L만 꺼냅니다.

### 4.1 progress_status (기준)

| 컬럼 | B/L ↔ P/L에서의 용도 |
|------|----------------------|
| `invoice_no` | P/L OCR 조회 키 |
| `bill_of_landing_number` | B/L OCR 조회 키 (`bl_no`) |

### 4.2 B/L OCR (`billOfLanding`)

```sql
-- OriginDataComparisonMapper.findBillOfLandingOcrByBlNo
SELECT pieces, bl_no, invoice_no, ...
FROM bill_of_landing_ocr
WHERE bl_no = #{blNo}          -- progress_status.bill_of_landing_number
ORDER BY id DESC
LIMIT 1
```

- **B/L No. 기준** 최신 1건
- `pieces` → `leftValue`

> `invoice_no`가 아니라 **`bill_of_landing_number`** 로 B/L을 찾습니다.

### 4.3 P/L OCR (`packingLists`)

```sql
-- OriginDataComparisonMapper.findPackingListOcrByInvoiceNo
SELECT pieces, invoice_no, ...
FROM packing_list_ocr
WHERE invoice_no = #{invoiceNo}   -- progress_status.invoice_no
ORDER BY id ASC
```

- 같은 Invoice에 P/L이 **여러 건**일 수 있음
- 각 row의 `pieces`를 **숫자로 합산** → `rightValue`

### 4.4 P/L 합산 로직 (`OriginDataSources.sumPackingListPieces`)

```java
BigDecimal sum = 0;
for (PackingListOcr pl : packingLists) {
    BigDecimal pieces = parsePieces(pl.getPieces());  // 콤마 제거 후 BigDecimal
    if (pieces != null) {
        sum += pieces;
        hasValue = true;
    }
}
return hasValue ? sum : null;   // 한 건도 파싱 가능한 pieces가 없으면 null
```

예:

| packing_list_ocr | pieces | 합산 |
|------------------|--------|------|
| row 1 | 40 | |
| row 2 | 35 | **75** |

---

## 5. 2단계 — 비교 행 생성 (`BlPlOriginDataVerifier`)

핵심 코드:

```java
BillOfLandingOcr billOfLanding = sources.getBillOfLanding();
String blPieces = billOfLanding != null ? billOfLanding.getPieces() : null;
String plPiecesSum = fieldEquivalencePolicy.formatDecimal(sources.sumPackingListPieces());

ComparisonRow row = ComparisonRow.builder()
        .fieldKey("pieces")
        .fieldLabel("Pieces")
        .matched(fieldEquivalencePolicy.equivalentNumeric(blPieces, plPiecesSum))
        .leftValue(blPieces)
        .rightFieldLabel("P/L (합산)")
        .rightValue(plPiecesSum)
        .build();

return OriginDataComparisonOutcome.builder().items(List.of(row)).build();
```

### 5.1 일치 판정 (`FieldEquivalencePolicy.equivalentNumeric`)

```java
// 양쪽 모두 파싱 가능한 숫자여야 true
// 콤마(,) 제거 후 BigDecimal 비교
"75"     ↔ "75"      → true
"75"     ↔ "75.0"    → true
"1,000"  ↔ "1000"    → true
null     ↔ null      → false  ★
"75"     ↔ null      → false
"abc"    ↔ "75"      → false (파싱 실패)
```

**null과 null도 `matched = false`** 입니다. (둘 다 없으면 “일치”로 보지 않음)

### 5.2 응답 필드 매핑

| JSON 필드 | 설정 여부 | 값 |
|-----------|-----------|-----|
| `fieldKey` | O | `"pieces"` |
| `fieldLabel` | O | `"Pieces"` |
| `leftValue` | O | B/L `pieces` (없으면 `null`) |
| `currentValue` | O | `leftValue`와 동일 (매퍼에서 복사) |
| `rightValue` | O | P/L 합산 (없으면 `null`) |
| `rightFieldLabel` | O | `"P/L (합산)"` |
| `rightSourceLabel` | X | **설정 안 함** → `null` |
| `masterFieldLabel` | X | `null` (Part 전용) |
| `masterValue` | X | `null` |
| `masterStatus` | X | `null` |

---

## 6. 사용자 예시 JSON 해석

```json
"blPlItems": [
  {
    "fieldKey": "pieces",
    "fieldLabel": "Pieces",
    "matched": false,
    "leftValue": null,
    "rightValue": null,
    "rightSourceLabel": null,
    "rightFieldLabel": "P/L (합산)",
    "currentValue": null,
    "masterFieldLabel": null,
    "masterValue": null,
    "masterStatus": null
  }
]
```

### 이 응답이 의미하는 것

```
leftValue  (B/L pieces)  = null
rightValue (P/L 합산)    = null
matched                  = equivalentNumeric(null, null) = false
```

**가능한 원인 (하나 이상 해당)**

| 원인 | 설명 |
|------|------|
| B/L OCR 없음 | `progress_status.bill_of_landing_number`가 null이거나, 해당 `bl_no`로 `bill_of_landing_ocr` 행이 없음 |
| B/L `pieces` 비어 있음 | B/L 행은 있으나 `pieces` 컬럼이 null/빈 문자열 |
| P/L OCR 없음 | 해당 `invoice_no`로 `packing_list_ocr` 행이 없음 |
| P/L `pieces` 전부 비어 있음 | P/L 행은 있으나 `pieces`가 null/빈 값/숫자 파싱 불가 |
| B/L만 업로드 | 선적 서류에 INV만 올리고 B/L·P/L을 안 올린 케이스 |
| IP에 P/L 없음 | `_IP` 합본 업로드 시 `packingList` OCR을 안 넣은 경우 |

즉, **비교할 숫자가 양쪽 모두 없어서** `matched: false`, 값은 전부 `null`로 나온 상태입니다.

---

## 7. 정상 일치 예시

### 데이터

```
progress_status
  invoice_no = "INV-001"
  bill_of_landing_number = "BL-999"

bill_of_landing_ocr (bl_no = BL-999)
  pieces = "75"

packing_list_ocr (invoice_no = INV-001)
  row1 pieces = "40"
  row2 pieces = "35"
```

### 결과

```json
{
  "fieldKey": "pieces",
  "fieldLabel": "Pieces",
  "matched": true,
  "leftValue": "75",
  "rightValue": "75",
  "rightFieldLabel": "P/L (합산)",
  "currentValue": "75"
}
```

---

## 8. 불일치 예시 (값은 있으나 숫자 다름)

```
B/L pieces  = "80"
P/L 합산    = "75"
→ matched = false
→ leftValue = "80", rightValue = "75"
```

---

## 9. `blPlItems` vs `partItems` 비교

| 구분 | `blPlItems` | `partItems` |
|------|-------------|-------------|
| 행 개수 | **항상 1행** | 품번당 2행 (`hs_code` + `new_hs`) |
| 좌측 | B/L `pieces` | DR `hts` / Invoice `hs_code` |
| 우측 | P/L 합산 `pieces` | (미사용) |
| Master | 미사용 | `part_master.hs` |
| 일치 규칙 | **숫자** (`equivalentNumeric`) | **문자열** (`equivalentText`) |
| company_id 필수 | 아니오 | **예** (없으면 빈 배열) |

---

## 10. 데이터 관계도

```mermaid
erDiagram
    progress_status ||--o| bill_of_landing_ocr : "bill_of_landing_number = bl_no"
    progress_status ||--o{ packing_list_ocr : "invoice_no"

    progress_status {
        bigint id PK
        string invoice_no
        string bill_of_landing_number
    }

    bill_of_landing_ocr {
        string bl_no
        string pieces
    }

    packing_list_ocr {
        string invoice_no
        string pieces
    }
```

**연결 요약**

- B/L: `progress_status.bill_of_landing_number` → `bill_of_landing_ocr.bl_no`
- P/L: `progress_status.invoice_no` → `packing_list_ocr.invoice_no` (N건 합산)

---

## 11. 선적 서류 업로드와의 관계

B/L·P/L 데이터는 `POST /api/ocr/upload` 시 저장됩니다.

| 업로드 파일 | 저장 테이블 | blPlItems에 영향 |
|-------------|-------------|------------------|
| `blFile` (`_BL`) | `bill_of_landing_ocr` | `leftValue` |
| `plFile` (`_PL`) | `packing_list_ocr` | `rightValue` |
| `ipFile` (`_IP`) | invoice + **선택적** packing_list | `packingList` OCR 넣었을 때만 `rightValue` |

자세한 업로드 흐름: [`shipping-document-upload-flow.md`](./shipping-document-upload-flow.md)

---

## 12. 주요 클래스 / 파일

| 구분 | 클래스 | 역할 |
|------|--------|------|
| 검증 | `BlPlOriginDataVerifier` | **blPlItems 1행 생성** |
| 소스 | `OriginDataSources.sumPackingListPieces()` | P/L pieces 합산 |
| 로더 | `OriginDataSourceLoader` | B/L·P/L OCR 로드 |
| 정책 | `FieldEquivalencePolicy.equivalentNumeric()` | 숫자 일치 판정 |
| 매퍼 | `OriginDataComparisonResponseMapper` | DTO 변환 |
| SQL | `OriginDataComparison.xml` | `findBillOfLandingOcrByBlNo`, `findPackingListOcrByInvoiceNo` |
| 테스트 | `BlPlOriginDataVerifierTest` | 40+35=75 일치 케이스 |

---

## 13. 프론트엔드 참고

- 화면: `work-process-status/detail` — `CompareOriginData.tsx`
- B/L ↔ P/L 탭에서 `leftValue`(B/L) vs `rightValue`(P/L 합산) 표시
- `matched === false` → 불일치 강조
- `leftValue`·`rightValue` 모두 `null`이면 “데이터 없음” 상태로 보면 됨

---

## 14. 관련 문서

- Part 검증: [`progress-detail-part-items.md`](./progress-detail-part-items.md)
- 원본 데이터 비교 4탭 전체: [`origin-data-comparison-flow.md`](./origin-data-comparison-flow.md)

---

*문서 기준: `ctl_backend` 현재 구현 (`BlPlOriginDataVerifier`, `OriginDataSourceLoader`).*
