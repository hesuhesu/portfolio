# 선적 서류 업로드 API 동작 상세 (`POST /api/ocr/upload`)

`OcrController.upload` → `ShippingDocumentUploadService.upload` → `RuleEvaluationService.evaluateAfterUpload`까지의 **현재 구현**을 기준으로 정리한 문서입니다.

---

## 1. API 개요

| 항목 | 내용 |
|------|------|
| **URL** | `POST /api/ocr/upload` |
| **Content-Type** | `multipart/form-data` |
| **권한** | `MenuId.SHIPPING` + `EDIT` |
| **트랜잭션** | `@Transactional` — 파일 저장·OCR 저장·룰 판정이 **한 트랜잭션** |
| **진입점** | `OcrController` → `ShippingDocumentUploadService.upload()` |

### 일반적인 사용 흐름

클라이언트는 보통 **2단계**로 호출합니다.

1. **`POST /api/ocr`** — PDF/이미지에서 GPT OCR 추출 (DB 저장 없음)
2. **`POST /api/ocr/upload`** — 사용자가 확인·수정한 OCR JSON + 원본 파일을 함께 저장하고 룰 AI 판정 실행

```mermaid
sequenceDiagram
    participant Client
    participant Controller as OcrController
    participant Upload as ShippingDocumentUploadService
    participant Storage as FileStorageService
    participant DB as Database
    participant Rule as RuleEvaluationService
    participant GPT as OpenAI

    Client->>Controller: multipart (files + ocrResults + companyId)
    Controller->>Upload: upload(...)

    Note over Upload: 1. 사전 검증
    Note over Upload: 2. 파일별 저장 + OCR UPSERT
    Upload->>Storage: store / duplicate
    Upload->>DB: shipping_documents, OCR 테이블

    Upload->>Rule: evaluateAfterUpload()
    loop invoice_no 별
        Rule->>DB: 소스 데이터·룰 조회
        Rule->>GPT: 룰별 판정 프롬프트
        Rule->>DB: rule_decision_result, progress_status
    end

    Upload-->>Controller: ShippingDocumentUploadRes
    Controller-->>Client: DefaultRes (업로드 결과 + ruleEvaluations)
```

---

## 2. 요청 파라미터

| 파라미터 | Part / Query | 필수 | 설명 |
|----------|--------------|------|------|
| `blFile` | `@RequestPart` | X* | B/L 파일. 파일명 접미사 `_BL` |
| `invFile` | `@RequestPart` | X* | Invoice 단독 파일. 접미사 `_INV` (또는 `_IP` 호환, 아래 참고) |
| `ipFile` | `@RequestPart` | X* | Invoice+P/L 합본 파일. 접미사 `_IP` |
| `plFile` | `@RequestPart` | X* | Packing List 파일. 접미사 `_PL` |
| `ocrResults` | `@RequestPart` (JSON) | **O** | OCR 결과 객체 |
| `companyId` | `@RequestParam` | X | 업체 PK. 미입력 시 **공통 룰만** 판정 |

\* `blFile`, `invFile`, `ipFile`, `plFile` 중 **최소 1개**는 비어 있지 않아야 합니다.

### 2.1 파일명 규칙 (`ShippingDocumentFileNameSupport`)

확장자를 제외한 파일명 **끝**이 아래 접미사여야 합니다.

| 접미사 | 문서 유형 | DB `shipping_documents.type` |
|--------|-----------|------------------------------|
| `_BL` | B/L | `BL` |
| `_INV` | Invoice 단독 | `INV` |
| `_IP` | Invoice+P/L 합본 | **저장 시 INV + PL 두 건으로 분리** (type `IP`는 DB에 저장하지 않음) |
| `_PL` | Packing List | `PL` |

예: `SHIP-001_BL.pdf`, `DOC_INV.png`

### 2.2 `invFile` vs `ipFile` 호환

- `ipFile` part에 `_IP` 파일을 보내는 것이 **정식** 경로입니다.
- **호환**: `invFile` part에 `_IP` 접미사 파일을 보내면 내부적으로 `ipFile`로 처리합니다.
- `ipFile`과 `invFile(_IP)`를 **동시에** 보내면 `INVALID_PARAMETER` 오류입니다.

---

## 3. `ocrResults` 구조 (`ShippingDocumentUploadOcrReq`)

```json
{
  "billOfLanding": [
    {
      "invoiceNo": "INV-2026-001",
      "blNo": "BL123",
      "weight": "100",
      "pieces": "5",
      "shipper": "...",
      "consignee": "...",
      "type": "AWB"
    }
  ],
  "invoice": [
    {
      "invoiceNo": "INV-2026-001",
      "invoiceTotal": "10000",
      "exporter": "Exporter Co.",
      "consignee": "Consignee Co.",
      "lines": [
        {
          "lineNo": "1",
          "materialNo": "MAT-001",
          "quantity": "10",
          "uom": "EA",
          "unitPrice": "100",
          "extendedPrice": "1000",
          "coo": "KR",
          "hsCode": "8537"
        }
      ]
    }
  ],
  "packingList": [
    {
      "invoiceNo": "INV-2026-001",
      "pieces": "5"
    }
  ]
}
```

- `packingList` / `invoice` / `billOfLanding` 모두 **배열** (invoiceNo별). 하위 호환으로 **단일 객체**도 허용 (`ACCEPT_SINGLE_VALUE_AS_ARRAY`).

### 3.1 파일 ↔ OCR 필드 대응 (필수/선택)

| 업로드 파일 | `ocrResults` 필드 | 필수 여부 |
|-------------|-------------------|-----------|
| `blFile` | `billOfLanding` (배열, 1건 이상) | 파일 있으면 **필수** (단일 객체도 허용) |
| `invFile` (`_INV`) | `invoice` (배열, 1건 이상) | 파일 있으면 **필수** |
| `ipFile` / `invFile(_IP)` | `invoice` (배열, 1건 이상) | 파일 있으면 **필수** |
| `ipFile` / `invFile(_IP)` | `packingList` (배열, 선택) | **선택** (P/L 정보가 있을 때만, 단일 객체도 허용) |
| `plFile` | `packingList` (배열, 1건 이상) | 파일 있으면 **필수** (단일 객체도 허용) |

**교차 검증 규칙**

- 파일 없이 해당 OCR 필드만 보낼 수 **없음** (예: `blFile` 없이 `billOfLanding`만 X)
- `invFile`/`ipFile` 없이 `invoice`만 보낼 수 **없음**
- `plFile`/`ipFile` 없이 `packingList`만 보낼 수 **없음**

### 3.2 Invoice OCR 데이터 형식

- API 요청: **`invoice`는 invoiceNo별 그룹 배열** (`List<InvoiceOcrRes>`)
- DB 저장: `InvoiceOcrConverter.flatten()`으로 **라인(flat) 목록**으로 변환 후 저장
- 하나의 `_INV`/`_IP` 파일에 **여러 invoiceNo**가 있을 수 있음 (그룹별로 각각 헤더+라인 저장)

---

## 4. 처리 단계 상세

### 4.1 1단계 — 사전 검증

`ShippingDocumentUploadService.upload()` 진입 직후, **파일 저장 전**에 실행됩니다.

```
① ocrResults null → MISSING_REQUIRED_FIELD
② validateInvoiceNos()
   - billOfLanding / invoice 그룹 / packingList 중
     invoiceNo가 null·빈 문자열이면 → OCR_INVOICE_NO_REQUIRED (E400012)
③ validateNotAlreadyApproved()
   - ocrResults에서 수집한 invoice_no 중
     progress_status.status = 'COMPLETE' 인 건이 있으면 → ALREADY_APPROVE_DATA (E300011)
④ resolveUploadFiles() — invFile(_IP) 호환 처리
⑤ 최소 1개 파일 존재 확인 → 없으면 INVALID_PARAMETER
⑥ 파일 ↔ OCR 쌍 검증 (validateOptionalDocumentPair 등)
```

**invoice_no 수집** (`ShippingDocumentUploadInvoiceNoSupport.collectInvoiceNos`)

- `billOfLanding[].invoiceNo`
- `invoice[].invoiceNo` (그룹별)
- `packingList[].invoiceNo`
- 중복 제거, 순서 유지 (`LinkedHashSet`)

**invoiceNo 중복 정책 (요청 body)**

| 필드 | 정책 |
|------|------|
| `billOfLanding[]` | 동일 `invoiceNo` 2건 이상 → `INVALID_PARAMETER` |
| `packingList[]` | 동일 `invoiceNo` 2건 이상 → `INVALID_PARAMETER` |
| `invoice[]` | 같은 `invoiceNo` 라인은 **그룹으로 합침** (거부하지 않음). invoiceNo당 `shipping_documents` 1행 |

---

### 4.2 2단계 — 문서 유형별 업로드

업로드 순서: **BL → INV → IP → PL** (해당 파일이 있을 때만)

각 유형은 공통적으로 `storeOrDuplicateAndInsert` / `duplicateAndInsert` 헬퍼로:

1. 파일명으로 문서 유형 검증
2. 첫 invoiceNo: `FileStorageService.store`, 이후: `duplicateToFolder`
3. `shipping_documents` INSERT (문서당 identifyKey 1개)
4. OCR 테이블 UPSERT

#### (A) B/L — `uploadBlPerInvoiceNo()`

```
blFile → billOfLanding 항목(invoiceNo)별 shipping_documents (type=BL) 복제
       → bill_of_landing_ocr UPSERT
```

응답 `billOfLanding[]`: 생성한 **모든** BL 문서 (각 item에 `invoiceNo`).

#### (B) Invoice 단독 — `uploadInvPerInvoiceNo()`

```
invFile → invoiceNo별 shipping_documents (type=INV) 복제
        → 각 행에 해당 invoice_no OCR UPSERT (`replaceInvoiceOcr`)
```

한 파일에 invoiceNo가 N개면 `shipping_documents`도 N행 (첫 건 store, 이후 파일 duplicate).

#### (C) Invoice+P/L 합본 — `uploadIpPerInvoiceNo()`

`_IP` 파일은 invoiceNo마다 INV 행을 만들고, **packingList OCR이 있을 때만** PL 행을 만듭니다.

```
ipFile (원본 1개)
  invoiceNo #1 ├─ storage/inv/ → shipping_documents INV → invoice OCR
               └─ (packingList 있으면) storage/pl/ → shipping_documents PL → PL OCR
  invoiceNo #2 ├─ (duplicate) …
  packingList-only invoiceNo → storage/pl/ → shipping_documents PL만 (INV 행 없음)
```

- 응답 `invoicePl[]`: 이번 IP 업로드로 만든 **모든** 문서 (INV 행 `type=IP`, PL 행 `type=PL`, 각 `invoiceNo`)
- packingList OCR이 없으면 **해당 invoiceNo의 PL 행도 생성하지 않음**
- invoice OCR에 없고 packingList에만 있는 invoiceNo → **PL 행만** 생성
- INV·PL 각각 **문서당 identifyKey 1개** (파일명과 `shipping_documents.identify_key` 동일)

#### (D) P/L 단독 — `uploadPlPerInvoiceNo()`

```
plFile → packingList 항목(invoiceNo)별 shipping_documents (type=PL) 복제
       → packing_list_ocr UPSERT
```

응답 `packingList[]`: 생성한 **모든** PL 문서.

---

### 4.3 3단계 — `shipping_documents` INSERT

`insertShippingDocument()` 공통 처리:

| 필드 | 값 |
|------|-----|
| `file_url` | 스토리지 URL |
| `file_name` | 원본 파일명 |
| `type` | `BL` / `INV` / `PL` (IP는 저장 안 함) |
| `ocr_status` | `COMPLETED` (업로드 시점에 OCR 완료로 간주) |
| `identify_key` | 문서당 1개 UUID (저장 파일명의 identifyKey와 동일) |
| `file_size` | 바이트 |
| `page_count` | PDF/이미지 페이지 수 (`DocumentPageCountSupport`) |
| `is_delete` | `false` |

---

### 4.4 4단계 — OCR 저장 (UPSERT) 상세

#### B/L · P/L (단순 UPSERT)

| 테이블 | 매칭 키 | 동작 |
|--------|---------|------|
| `bill_of_landing_ocr` | `invoice_no` | 있으면 UPDATE + `shipping_documents_id` 갱신, 없으면 INSERT |
| `packing_list_ocr` | `invoice_no` | 동일 |

#### Invoice (헤더 + 품목 분리 저장) ★

Invoice는 **2테이블** 구조입니다.

```
invoice_ocr          ← invoice_no당 헤더 1건 (invoiceTotal, exporter, consignee)
invoice_ocr_material ← 품목 라인 N건 (materialNo, quantity, uom, ...)
```

`replaceInvoiceOcr()` 처리:

1. flat 라인을 `invoice_no`별로 그룹핑 (`groupInvoiceLinesByInvoiceNo`)
2. 그룹마다 `replaceInvoiceOcr()` 실행
   - 헤더: 라인들에서 `invoiceTotal`, `exporter`, `consignee` 병합
   - 기존 `invoice_no` 헤더 있으면 UPDATE, 없으면 INSERT
   - **`invoice_ocr_material` 전량 DELETE 후** 이번 OCR 라인으로 재INSERT  
     → 재업로드 시 라인 추가·삭제가 반영됨
3. 이전 `shipping_documents_id`가 있고, 다른 OCR이 참조하지 않으면 **이전 문서 소프트 삭제**

#### 이전 shipping_documents 소프트 삭제

`deleteReplacedShippingDocument(previousId, newId)`:

```
previousId != newId
AND countOcrReferencesByShippingDocumentsId(previousId) == 0
→ shipping_documents.is_delete = 1
```

- **디스크 파일은 삭제하지 않음**
- 다른 invoice_no OCR이 같은 문서를 참조 중이면 삭제하지 않음

---

### 4.5 5단계 — 룰 AI 판정 (`ShippingDocumentValidationService`)

업로드·OCR 저장이 끝난 뒤 **같은 트랜잭션**에서 호출됩니다.

```java
shippingDocumentValidationService.validateAfterUpload(ocrResults, companyId, member);
```

#### invoice_no별 반복

4.1에서 수집한 **각 invoice_no**마다 `evaluateInvoiceGroup()` 실행.

#### 5-1. 소스 데이터 묶음 (`loadContext`)

DB에서 invoice_no 기준으로 **현재 저장된 전체 데이터**를 조회합니다.

| 소스 | 조회 |
|------|------|
| `bill_of_landing_ocr` | `invoice_no = ?` |
| `invoice_ocr` + material | `invoice_no = ?` |
| `packing_list_ocr` | `invoice_no = ?` |
| `daily_report_data` | `delivery_no = ?` (= Invoice No.) |

> 이번 요청에 BL만 올렸어도, **DB에 같은 invoice_no의 INV/PL이 이미 있으면** 묶음에 포함됩니다.

#### 5-2. 적용 룰 조회

| `companyId` | 적용 룰 |
|-------------|---------|
| `null` | `rule.company_id IS NULL` (공통 룰만) |
| 값 있음 | 공통 룰 + 해당 업체 룰 |

#### 5-3. `progress_status` UPSERT

| 상황 | 동작 |
|------|------|
| `invoice_no` 기존 행 있음 | 기존 `id` 유지, B/L No·업체·업로더 등 갱신 준비 |
| 없음 | INSERT (`risk_score=0`, `degree=D0`, `status=WAITING`) |

판정 후 갱신 필드:

| 필드 | 설정 |
|------|------|
| `bill_of_landing_number` | B/L OCR `blNo` → 없으면 기존값 |
| `company_id` | 요청 `companyId` |
| `company_name` | OCR `invoice[].consignee` (해당 invoiceNo 그룹) |
| `risk_score` | `IN_RANGE` 룰의 risk_score 합 |
| `degree` | `DangerDegreeResolver` (D0~D3) |
| `status` | `D0` → `AUTO`, 그 외 → `WAITING` |
| `uploader_id` | 로그인 사용자 |

#### 5-4. 룰별 GPT 판정

각 rule에 대해:

1. `RuleEvaluationPromptFactory` — rule 조건 + 소스 JSON → 프롬프트
2. `OpenAiClient.askText()` — 텍스트 GPT 호출
3. 파싱 결과: `decision` (`IN_RANGE` / `OUT_OF_RANGE`) + `reason`

#### 5-5. `rule_decision_result` 저장

1. 해당 `progress_status_id`의 **기존 판정 전체 DELETE**
2. 룰별 결과 **일괄 INSERT**

Risk Score 합산:

- **`IN_RANGE`인 룰만** `risk_score` 합산
- `OUT_OF_RANGE`는 `outOfRangeCount`에만 반영, score 합산 제외

---

## 5. 응답 (`ShippingDocumentUploadRes`)

```json
{
  "code": "0000",
  "message": "등록되었습니다.",
  "data": {
    "uploadedCount": 2,
    "documentCount": 3,
    "billOfLanding": [
      {
        "shippingDocumentId": 101,
        "identifyKey": "uuid-...",
        "fileUrl": "...",
        "fileName": "DOC_BL.pdf",
        "type": "BL",
        "invoiceNo": "INV-2026-001",
        "fileSize": 12345,
        "pageCount": 1,
        "ocrStatus": "COMPLETED"
      }
    ],
    "invoice": null,
    "invoicePl": [
      {
        "shippingDocumentId": 102,
        "type": "IP",
        "invoiceNo": "INV-2026-001",
        "...": "..."
      },
      {
        "shippingDocumentId": 103,
        "type": "PL",
        "invoiceNo": "INV-2026-001",
        "...": "..."
      }
    ],
    "packingList": null,
    "ruleEvaluations": [
      {
        "invoiceNo": "INV-2026-001",
        "progressStatusId": 50,
        "evaluatedRuleCount": 8,
        "outOfRangeCount": 2,
        "riskScore": 15.00,
        "degree": "D1",
        "status": "WAITING"
      }
    ]
  }
}
```

| 필드 | 설명 |
|------|------|
| `uploadedCount` | 업로드한 **파일 part 수** (1~4). IP는 part 1개여도 DB에 INV(+PL) 다행 가능 |
| `documentCount` | 이번 요청으로 생성한 **shipping_documents 총 건수** (`billOfLanding`~`packingList` 배열 length 합) |
| `billOfLanding` / `invoice` / `invoicePl` / `packingList` | 생성한 문서 **전부** 배열. 미업로드 유형은 null. item에 `invoiceNo` 포함 |
| `ruleEvaluations` | invoice_no별 룰 판정 요약 (복수 invoice_no 가능) |

---

## 6. 시나리오 예시

### 시나리오 A — BL + INV + PL 각각 업로드

```
요청: blFile, invFile, plFile + ocrResults 3종 (invoiceNo 각 1개)
결과:
  - shipping_documents 3행 (BL, INV, PL)
  - OCR 3테이블 각 UPSERT
  - invoice_no 1개 → ruleEvaluations 1건
  - uploadedCount = 3, documentCount = 3
  - 응답 배열 각 1건
```

### 시나리오 B — IP 합본만 업로드

```
요청: ipFile + ocrResults.invoice (+ 선택적 packingList)
결과:
  - invoiceNo마다 INV 행; packingList 매칭 시 PL 행 추가
  - packingList-only invoiceNo → PL 행만
  - storage/inv, storage/pl 에 각각 파일 복제 저장
  - uploadedCount = 1
  - documentCount = 생성한 INV+PL 행 수
  - 응답 invoicePl[]: INV(type=IP) · PL(type=PL) 전부
```

### 시나리오 C — 같은 invoice_no 재업로드

```
기존: INV-001 invoice_ocr + material + shipping_documents #10
재업로드: invFile + 수정된 invoice lines
결과:
  - shipping_documents #20 INSERT
  - invoice_ocr 헤더 UPDATE, material DELETE→재INSERT
  - #10 참조 없으면 is_delete=1
  - progress_status 기존 행 UPDATE + rule_decision_result 재생성
```

### 시나리오 D — 이미 승인 완료된 invoice_no

```
progress_status.status = 'COMPLETE' 인 invoice_no 포함
→ ALREADY_APPROVE_DATA (E300011), 전체 롤백
```

---

## 7. 에러 코드 (주요)

| 코드 | 상황 |
|------|------|
| `E400012` | OCR `invoiceNo` 누락 |
| `E300011` | 이미 승인 완료(`COMPLETE`)된 invoice_no 포함 |
| `BLANK_FILE` | 파일 part가 비어 있음 |
| `INVALID_PARAMETER` | 파일↔OCR 불일치, 접미사 불일치, ipFile+invFile(_IP) 동시 전송, `billOfLanding`/`packingList` invoiceNo 중복 등 |
| `MISSING_REQUIRED_FIELD` | 필수 OCR 필드 누락 |
| `INVALID_FORMAT` | 파일명 접미사 규칙 위반 |
| `STORAGE_WRITE_FAILED` 등 | `FileStorageService` / `OcrService`가 던진 `CommonExceptions` |
| `DATABASE_ERROR` | `DataAccessException` → `GlobalExceptionHandler` |

---

## 8. 관련 DB 테이블

| 테이블 | 역할 |
|--------|------|
| `shipping_documents` | 업로드 파일 메타 (URL, type, page_count, is_delete) |
| `bill_of_landing_ocr` | B/L OCR (invoice_no 기준 UPSERT) |
| `invoice_ocr` | Invoice 헤더 (invoice_no 기준) |
| `invoice_ocr_material` | Invoice 품목 라인 |
| `packing_list_ocr` | P/L OCR (invoice_no 기준 UPSERT) |
| `progress_status` | invoice_no별 업무 진행 허브 |
| `rule_decision_result` | 룰별 AI 판정 결과 |
| `daily_report_data` | 룰 판정 소스 (delivery_no = invoice_no) |

---

## 9. 주요 클래스 맵

| 클래스 | 역할 |
|--------|------|
| `OcrController` | API 진입 (예외는 `GlobalExceptionHandler`로 전달) |
| `ShippingDocumentUploadService` | 검증, 파일 저장, OCR UPSERT, 룰 검증 호출 |
| `ShippingDocumentFileNameSupport` | `_BL/_INV/_IP/_PL` 접미사 판별 |
| `InvoiceOcrConverter` | invoice 그룹 ↔ flat 라인 변환 |
| `ShippingDocumentUploadInvoiceNoSupport` | OCR에서 invoice_no 수집 |
| `ShippingDocumentValidationService` | invoice_no별 룰 AI 판정 + progress_status 갱신 |
| `FileStorageService` | 물리 파일 저장 / IP용 duplicate |
| `DocumentPageCountSupport` | PDF·이미지 페이지 수 |

---

## 10. Controller 예외 처리

Controller의 try-catch(`FILE_UPLOAD_FAILED` 래핑)는 제거했다.
서비스·`FileStorageService`가 던진 `CommonExceptions`와 `DataAccessException`은 `GlobalExceptionHandler`가 그대로 처리한다
(`DataAccessException` → `DATABASE_ERROR`, 그 외 미처리 → `E999999`).

---

*문서 기준: `ctl_backend` 현재 구현 (`ShippingDocumentUploadService`, `ShippingDocumentValidationService`). OCR 추출(`POST /api/ocr`)까지 포함한 전체 흐름은 `ocr-and-rule-validation.md` 참고.*
