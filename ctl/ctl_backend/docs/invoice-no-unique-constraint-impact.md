# `bill_of_landing_ocr` / `packing_list_ocr` — `invoice_no` UNIQUE 해제 시 API 영향 분석

백엔드 코드 전체(`ctl_backend`)를 기준으로, 두 테이블의 **`invoice_no` UNIQUE 제약 해제** 시 영향받는 API·로직을 정리한 문서입니다.

---

## 1. 배경 — 현재 설계 전제

### 1.1 DB 제약 (운영에서 해제 예정)

| 테이블 | 제약 (해제 대상) | 의미 |
|--------|------------------|------|
| `bill_of_landing_ocr` | `invoice_no` UNIQUE | invoice_no당 OCR 행 **1건**만 허용 |
| `packing_list_ocr` | `invoice_no` UNIQUE | invoice_no당 OCR 행 **1건**만 허용 |

### 1.2 애플리케이션도 동일 전제를 사용

코드는 DB UNIQUE와 별개로, **업로드 UPSERT 시 `invoice_no`당 “대표 1건”** 을 가정합니다.

```java
// ShippingDocumentUploadService.saveBillOfLandingOcr / savePackingListOcr
existing = mapper.findByInvoiceNo(invoiceNo);  // ORDER BY id DESC LIMIT 1
if (existing != null) UPDATE;
else INSERT;
```

```xml
<!-- BillOfLandingOcr.xml, PackingListOcr.xml -->
WHERE invoice_no = #{invoiceNo}
ORDER BY id DESC
LIMIT 1
```

**핵심:** UNIQUE를 풀면 **같은 `invoice_no`로 여러 행이 공존**할 수 있지만, 대부분의 조회·저장 로직은 **그중 1건만** 보거나 **최신 1건만 갱신**합니다.

### 1.3 영향도 범례

| 표기 | 의미 |
|------|------|
| 🔴 **높음** | 데이터 중복·정합성 문제, 응답 왜곡, 고아(orphan) 행 누적 가능 |
| 🟡 **중간** | 정상 케이스는 유지되나, 중복 행 존재 시 결과가 달라지거나 비결정적 |
| 🟢 **낮음** | `shipping_documents_id` 기준 등으로 영향 거의 없음 |
| ⚪ **없음** | 해당 테이블/`invoice_no` 미사용 |

---

## 2. 영향 API 요약표

| API | 메서드 | 영향도 | 관련 테이블 | 요약 |
|-----|--------|--------|-------------|------|
| 선적 서류 OCR 추출 | `POST /api/ocr` | ⚪ 없음 | — | DB 저장 없음 |
| **선적 서류 업로드** | `POST /api/ocr/upload` | 🔴 **높음** | B/L, P/L | UPSERT가 최신 1건만 갱신, 구 행 잔존 |
| 선적 서류 목록 | `GET /api/ocr/uploads` | 🟢 낮음 | B/L, P/L | 문서 ID 기준 서브쿼리 위주 |
| **선적 서류 상세** | `GET /api/ocr/uploads/detail` | 🟡~🔴 | B/L, P/L | BL/PL은 LIMIT 1, IP 합본은 JOIN 중복 위험 |
| 업무 진행 목록 | `GET /api/progress` | ⚪ 없음 | — | OCR 테이블 직접 조회 없음 |
| **업무 진행 상세** | `GET /api/progress/{id}/detail` | 🟡 중간 | B/L, P/L | `blPlItems`·룰 소스 로드 방식 차이 |
| (업로드 부수효과) 룰 AI 판정 | `POST /api/ocr/upload` 내부 | 🟡 중간 | B/L, P/L | B/L은 최신 1건, P/L은 전체 합산 |

> `GET /api/progress/{id}/detail` 외에 원본 비교만 단독 호출하는 공개 API는 **없음**. 비교 로직은 모두 상세 API·업로드 룰 판정에서 재사용됩니다.

---

## 3. 테이블별 코드 사용처 전체 맵

### 3.1 `bill_of_landing_ocr`

| 사용처 | 파일 | `invoice_no` 사용 방식 |
|--------|------|------------------------|
| UPSERT (업로드) | `BillOfLandingOcrMapper.findByInvoiceNo` | `WHERE invoice_no = ?` **LIMIT 1** (최신 id) |
| 룰 판정 소스 | `OriginDataComparisonMapper.findBillOfLandingOcrByInvoiceNo` | **LIMIT 1** |
| 원본 비교 B/L 로드 | `findBillOfLandingOcrByBlNo` | `bl_no` 기준 **LIMIT 1** (`invoice_no` 무관) |
| 상세 BL | `ShippingDocumentMapper.findBillOfLandingDetailByInvoiceNo` | `blo.invoice_no = ?` + 문서 **LIMIT 1** |
| 목록 invoiceNo/blNo | `ShippingDocument.xml` 서브쿼리 | `shipping_documents_id` 기준 **LIMIT 1** |
| IP 목록 필터 EXISTS | `plo_pair.invoice_no = io_pair.invoice_no` | EXISTS (다건이어도 true) |
| OCR 참조 카운트 | `countOcrReferencesByShippingDocumentsId` | `shipping_documents_id` 기준 |

### 3.2 `packing_list_ocr`

| 사용처 | 파일 | `invoice_no` 사용 방식 |
|--------|------|------------------------|
| UPSERT (업로드) | `PackingListOcrMapper.findByInvoiceNo` | **LIMIT 1** (최신 id) |
| 룰 판정 소스 | `findPackingListOcrByInvoiceNo` | **전체 행** (`ORDER BY id ASC`) |
| 원본 비교 P/L | 동일 + `sumPackingListPieces()` | **전체 합산** |
| 상세 PL | `findPackingListDetailByInvoiceNo` | `plo.invoice_no = ?` + 문서 **LIMIT 1** |
| 상세 IP 합본 | `findCombinedInvPlDetailByInvoiceNo` | `LEFT JOIN plo ON plo.invoice_no = io.invoice_no` ⚠️ |
| 목록 / EXISTS | `ShippingDocument.xml` | 문서 ID 또는 EXISTS |

---

## 4. API별 상세 분석

### 4.1 ⚪ `POST /api/ocr` — OCR 추출

| 항목 | 내용 |
|------|------|
| **Controller** | `OcrController` (OCR extract) |
| **Service** | `OcrService` |
| **DB** | 저장하지 않음 |
| **영향** | **없음** |

응답 JSON에 `BillOfLandingOcr` / `PackingListOcr` DTO만 반환합니다.

---

### 4.2 🔴 `POST /api/ocr/upload` — 선적 서류 업로드

| 항목 | 내용 |
|------|------|
| **Controller** | `OcrController.upload()` |
| **Service** | `ShippingDocumentUploadService` |
| **Mapper** | `BillOfLandingOcrMapper`, `PackingListOcrMapper` |

#### 저장 흐름

```
blFile  → saveBillOfLandingOcr()
           └ findByInvoiceNo(invoiceNo)  // 최신 1건
           └ 있으면 UPDATE (해당 id만)
           └ 없으면 INSERT

plFile / ipFile의 packingList
        → savePackingListOcr()  // 동일 패턴
```

#### UNIQUE 해제 시 변경되는 동작

| 현재 (UNIQUE 있음) | 해제 후 |
|--------------------|---------|
| invoice_no당 행 최대 1건 → UPSERT가 항상 그 1건 갱신 | **같은 invoice_no로 여러 행 공존 가능** |
| 재업로드 시 기존 행 UPDATE | **id가 가장 큰 1건만 UPDATE**, 나머지 구 행은 **그대로 잔존** |
| INSERT는 invoice_no 최초일 때만 | invoice_no가 이미 있어도, “최신”이 아닌 **별도 행이 남을 수 있음** |

#### 부수 효과 — `shipping_documents` 소프트 삭제

`deleteReplacedShippingDocument()`는 **갱신된 OCR 행의 `shipping_documents_id`** 만 추적합니다.  
구 duplicate OCR 행이 **옛 `shipping_documents_id`를 계속 참조**하면, 문서 삭제 판단이 꼬일 수 있습니다.

#### 연쇄 — 룰 AI 판정 (같은 요청 내)

업로드 성공 후 `RuleEvaluationService.evaluateAfterUpload()` 호출:

| 소스 | 조회 | 중복 시 |
|------|------|---------|
| B/L | `findBillOfLandingOcrByInvoiceNo` **LIMIT 1** | AI 프롬프트에 **최신 B/L 1건만** 포함 |
| P/L | `findPackingListOcrByInvoiceNo` **전체** | **모든 P/L 행**이 프롬프트에 포함 (합산·판정에 모두 반영) |

**영향:** 🔴 저장 정합성 + 🟡 룰 판정 입력 데이터

---

### 4.3 🟢 `GET /api/ocr/uploads` — 선적 서류 목록

| 항목 | 내용 |
|------|------|
| **Controller** | `OcrController.getUploads()` |
| **Service** | `ShippingDocumentListService` |
| **Mapper** | `ShippingDocumentMapper.findShippingDocuments` |

목록의 `invoiceNo` / `blNo`는 **`shipping_documents.id` 기준 서브쿼리**로 가져옵니다.

```sql
(SELECT blo.invoice_no FROM bill_of_landing_ocr blo
 WHERE blo.shipping_documents_id = sd.id LIMIT 1)
```

문서 1건당 OCR 서브쿼리 1건이므로, **같은 invoice_no가 다른 문서에 중복**돼도 목록 행 자체는 문서 단위로 유지됩니다.

**예외 (🟡):** `documentType=IP` 필터의 `EXISTS` 절은 `plo_pair.invoice_no = io_pair.invoice_no`로 매칭 — P/L이 invoice_no로 여러 건이어도 EXISTS는 true이므로 **필터 결과는 동일**, 다만 **어느 PL과 짝인지는 불명확**해질 수 있습니다.

**영향:** 🟢 대체로 낮음

---

### 4.4 🟡~🔴 `GET /api/ocr/uploads/detail` — 선적 서류 상세

| 항목 | 내용 |
|------|------|
| **Controller** | `OcrController.getUploadDetail()` |
| **Service** | `ShippingDocumentDetailService.getDetail()` |
| **Mapper** | `ShippingDocumentMapper` |

#### `documentType=BL`

```sql
-- findBillOfLandingDetailByInvoiceNo
WHERE sd.type = 'BL'
  AND blo.invoice_no = #{invoiceNo}
ORDER BY sd.created_at DESC
LIMIT 1
```

- 동일 `invoice_no`에 B/L 문서·OCR가 여러 세트면 **가장 최근 업로드 1건**만 반환
- 구 데이터는 응답에 **나타나지 않음** (하지만 DB에는 남음)

**영향:** 🟡 — 항상 “최신 1건”만 보여 줌

#### `documentType=PL`

```sql
-- findPackingListDetailByInvoiceNo
WHERE sd.type = 'PL'
  AND plo.invoice_no = #{invoiceNo}
ORDER BY sd.created_at DESC
LIMIT 1
```

BL과 동일 패턴.

**영향:** 🟡

#### `documentType=IP` (Invoice+P/L 합본) — ⚠️ 주의

```sql
-- findCombinedInvPlDetailByInvoiceNo
LEFT JOIN packing_list_ocr plo ON plo.invoice_no = io.invoice_no
```

- Invoice **품목 라인 1행 × 매칭되는 P/L OCR N행** → **결과 행 수폭증 (카테시안 곱)**
- `invoiceOcrRows` collection에 **중복 라인**이 들어갈 수 있음
- `packingListOcr` association도 **비결정적**으로 여러 PL 중 하나에 묶일 수 있음

**영향:** 🔴 — `invoice_no` 중복 시 **응답 구조 깨짐 가능성 가장 큼**

#### `documentType=INV`

- `invoice_ocr` 기준 (`invoice_no` UPSERT는 별도 테이블) — B/L·P/L UNIQUE와 **직접 무관**

---

### 4.5 ⚪ `GET /api/progress` — 업무 진행 목록

| 항목 | 내용 |
|------|------|
| **Service** | `WorkProgressService.getWorkProgresses()` |
| **Mapper** | `WorkProgress.xml` |

`progress_status` + `rule_decision_result`만 조회.  
`bill_of_landing_ocr` / `packing_list_ocr` **직접 참조 없음**.

**영향:** 없음

---

### 4.6 🟡 `GET /api/progress/{id}/detail` — 업무 진행 상세

| 항목 | 내용 |
|------|------|
| **Service** | `WorkProgressService.getDetail()` → `OriginDataComparisonQueryService` |
| **비교** | `OriginDataVerifierRegistry.verifyAll()` |

#### `originDataComparisons.blPlItems` (B/L ↔ P/L)

| 값 | 로드 방식 | 중복 `invoice_no` 시 |
|----|-----------|----------------------|
| B/L `pieces` (left) | `findBillOfLandingOcrByBlNo(progress.bill_of_landing_number)` **LIMIT 1** | `bl_no` 기준 최신 1건 (`invoice_no` UNIQUE와 무관) |
| P/L 합산 (right) | `findPackingListOcrByInvoiceNo` **전체** → `sumPackingListPieces()` | **모든 P/L 행 합산** (이미 다건 대응) |

**영향:** 🟡

- P/L: 중복 행이 **의도적 다건**이면 합산 값이 커짐 (예: pieces 40+35+40)
- B/L: `bl_no`로만 찾으므로, **같은 invoice_no에 B/L OCR만 여러 건**인 경우는 blPlItems에 직접 반영 안 됨

#### `invDr` / `invInternal` / `partItems`

- Invoice·DR·Part Master만 사용 → **B/L·P/L OCR `invoice_no` UNIQUE와 무관**

#### (참고) 상세 API는 룰 판정을 다시 실행하지 않음

`ruleDecisions`는 `rule_decision_result` **저장 스냅샷** 조회.  
중복 행이 생긴 **이후** 재업로드하지 않으면 과거 판정 결과는 그대로입니다.

---

## 5. 영향 없는 API / 모듈 (확인 완료)

아래는 `bill_of_landing_ocr` / `packing_list_ocr`를 **`invoice_no`로 조회·저장하지 않음**.

| 구분 | 예시 |
|------|------|
| 인증·회원 | `/api/auth/**`, `/api/my/**`, `/api/members/**` |
| 업체·템플릿·파트마스터 | `/api/company/**` (OCR 컬럼명 검증만 테이블 **이름** 참조) |
| 판단로그 | `/api/specials/decision-logs/**`, `/api/company/{id}/decision-logs/**` |
| 데일리 리포트 | `/api/daily/**` |
| 승인 | `/api/approval/**` (`progress_status` 스냅샷만) |
| 알림 | `/api/notifications/**` |
| 대시보드 | Dashboard (OCR 테이블 미조회) |
| Critical request log | `/api/critical/log/**` |

---

## 6. UNIQUE 해제 시나리오별 동작 변화

### 시나리오 A — 동일 invoice_no로 B/L 재업로드 (현재도 가능)

```
1차 업로드: invoice_no=INV-1, bl_no=BL-A → row id=10
2차 업로드: invoice_no=INV-1, bl_no=BL-B → row id=10 UPDATE (UNIQUE 있을 때)

UNIQUE 해제 + 코드 변경 없음:
  findByInvoiceNo → id=10 (최신)
  → id=10만 UPDATE, bl_no=BL-B
  → 만약 실수로 INSERT 경로 타면 id=11 추가 → id=10 구 데이터 잔존
```

### 시나리오 B — 서로 다른 B/L 문서가 같은 invoice_no (UNIQUE 해제 후 새로 가능)

```
row1: invoice_no=INV-1, shipping_documents_id=100
row2: invoice_no=INV-1, shipping_documents_id=200  ← UNIQUE 해제 후 INSERT 가능

상세 BL 조회: created_at 최신 문서 1건만
룰 판정 B/L: id 큰 row 1건만
구 row1: 고아 데이터로 남을 수 있음
```

### 시나리오 C — P/L invoice_no 중복 + IP 상세 조회

```
invoice_ocr_material 3라인
packing_list_ocr 동일 invoice_no 2건

findCombinedInvPlDetailByInvoiceNo
→ 최대 3×2=6 result row → invoice 라인 중복 표시
```

### 시나리오 D — blPlItems P/L 합산

```
packing_list_ocr: INV-1 pieces=40, INV-1 pieces=35 (2행)
→ rightValue = 75 (의도한 다건 합산이면 OK, 실수 중복이면 과대 합산)
```

---

## 7. 제약 해제만 하고 코드를 안 바꿀 때 리스크 정리

| 리스크 | 심각도 | 설명 |
|--------|--------|------|
| UPSERT 고아 행 | 🔴 | 같은 `invoice_no` OCR가 여러 건 쌓이고, **최신 1건만** 갱신 |
| IP 상세 조회 중복 | 🔴 | `LEFT JOIN plo ON invoice_no` 카테시안 곱 |
| 룰 AI B/L 입력 편향 | 🟡 | 최신 B/L 1건만 GPT에 전달 |
| P/L 합산 과대 | 🟡 | 의도치 않은 duplicate P/L 행이 합산에 포함 |
| BL/PL 상세 “최신만” | 🟡 | 이전 업로드 이력이 API로 조회 불가 |
| 목록·INV·Part 비교 | 🟢 | 실질 영향 적음 |

---

## 8. 제약 해제 후 권장 대응 (참고)

코드 변경은 본 문서 범위 밖이나, UNIQUE 해제 목적에 맞게 선택할 수 있는 방향입니다.

| 방향 | 내용 |
|------|------|
| UPSERT 키 변경 | `invoice_no` → `(invoice_no, shipping_documents_id)` 또는 `bl_no` / 문서 ID 기준 |
| 조회 정리 | `findByInvoiceNo` LIMIT 1 대신 **활성 문서에 연결된 행**만 조회 |
| IP 상세 JOIN | `plo.shipping_documents_id` 등 **문서 단위**로 조인 |
| 정리 배치 | 동일 `invoice_no` 구 OCR 행 주기적 정리 또는 soft-delete |
| P/L 합산 | 합산 전 **중복 제거 규칙** (동일 `shipping_documents_id`만 등) |

---

## 9. 분석에 사용한 주요 파일

| 구분 | 경로 |
|------|------|
| 업로드 | `ocr/service/ShippingDocumentUploadService.java` |
| 상세 | `ocr/service/ShippingDocumentDetailService.java` |
| 목록 | `ocr/service/ShippingDocumentListService.java` |
| OCR Mapper | `mapper/ocr/BillOfLandingOcr.xml`, `PackingListOcr.xml`, `ShippingDocument.xml` |
| 진행 상세 | `progress/service/WorkProgressService.java`, `OriginDataComparisonQueryService.java` |
| 원본 비교 | `comparison/verifier/BlPlOriginDataVerifier.java`, `query/OriginDataSourceLoader.java` |
| 룰 판정 | `progress/rule/service/RuleEvaluationService.java` |
| 비교 SQL | `mapper/progress/OriginDataComparison.xml` |
| Controller | `ocr/controller/OcrController.java`, `progress/controller/WorkProgressController.java` |

---

## 10. 한 줄 결론

| 질문 | 답 |
|------|-----|
| **가장 크게 영향받는 API** | `POST /api/ocr/upload` (저장 UPSERT) |
| **조회 시 버그 가능성 가장 큰 API** | `GET /api/ocr/uploads/detail` (`documentType=IP`) |
| **업무 상세 API** | `GET /api/progress/{id}/detail`의 `blPlItems` — P/L 합산·B/L bl_no 조회 방식 주의 |
| **영향 없는 대표 API** | `POST /api/ocr`, `GET /api/progress`, 승인·회원·업체관리 등 |

**UNIQUE만 제거하고 애플리케이션을 그대로 두면**, DB는 다건을 허용하지만 코드는 여전히 **“invoice_no당 대표 1건”** 으로 동작해 **데이터 불일치·고아 행·IP 상세 왜곡**이 발생할 수 있습니다.

---

*문서 기준: `ctl_backend` 전체 grep 및 Mapper XML 분석 (2026-07).*
