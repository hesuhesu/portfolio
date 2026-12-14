# 선적 서류 OCR 및 룰 검증 로직

백엔드 기준으로 **OCR 추출 → 업로드 저장 → AI 룰 판정 → 업무 진행 현황 반영**까지의 현재 구현을 정리한 문서입니다.

---

## 1. 전체 흐름 개요

클라이언트는 일반적으로 **2단계**로 API를 호출합니다.

1. **`POST /api/ocr`** — 파일에서 OCR JSON 추출 (DB 저장 없음)
2. **`POST /api/ocr/upload`** — 파일 + OCR 결과 저장 후, **룰 AI 판정** 및 `progress_status` 갱신

```mermaid
sequenceDiagram
    participant FE as Frontend
    participant OCR as POST /api/ocr
    participant UP as POST /api/ocr/upload
    participant DB as Database
    participant GPT as OpenAI

    FE->>OCR: files, blTemplateId/invTemplateId/plTemplateId(선택)
    OCR->>GPT: 이미지 + OCR 프롬프트
    GPT-->>OCR: JSON 텍스트
    OCR-->>FE: results[].billOfLandingOcr / invoiceOcr / packingListOcr

    Note over FE: *Ocr → ocrResults 필드명 매핑 후 사용자 확인·수정

    FE->>UP: blFile/invFile/ipFile/plFile, ocrResults, companyId(선택)
    UP->>DB: shipping_documents INSERT
    UP->>DB: OCR 테이블 UPSERT
    UP->>DB: invoice_no 기준 소스 데이터 조회
    UP->>GPT: 룰별 판정 프롬프트
    GPT-->>UP: decision / reason JSON
    UP->>DB: rule_decision_result INSERT
    UP->>DB: progress_status INSERT or UPDATE
    UP-->>FE: 업로드 결과 + ruleEvaluations
```

---

## 2. OCR 추출 (`POST /api/ocr`)

### 2.1 요청

| 파라미터 | 필수 | 설명 |
|----------|------|------|
| `files` | O | PDF, JPG, PNG (복수 가능). 목록·각 파일이 null/empty면 `BLANK_FILE` |
| `blTemplateId` | X | B/L 템플릿 PK. **`_BL` 파일에만 적용** |
| `invTemplateId` | X | Invoice 템플릿 PK. **`_INV`·`_IP` 파일에 적용** |
| `plTemplateId` | X | P/L 템플릿 PK. **`_PL`·`_IP` 파일에 적용** |

- 문서유형과 무관한 templateId는 **해당 파일 처리 시 무시**한다 (예: `_INV` + `blTemplateId`만 → 표준 필드 추출).
- **복수 파일**: 한 파일이라도 실패하면 **전체 요청이 예외**로 실패한다 (부분 성공 없음).

### 2.2 처리 (`OcrService`)

1. `files` 목록 및 각 `MultipartFile` null/empty 검증 (`BLANK_FILE`)
2. 파일명 접미사로 문서 유형 판별
   - `_BL` → B/L
   - `_INV` → Invoice 단독
   - `_IP` → Invoice+P/L 합본
   - `_PL` → Packing List
3. 문서유형에 맞는 templateId만 로드 (`template` + `ocr_column` → 프롬프트 힌트). 없으면 표준 필드 fallback
4. 적용되는 templateId가 있을 때만 **템플릿 문서유형 ↔ 파일 유형** 일치 검증
5. 로컬 temp로 저장 → PDF/이미지는 **별도** OCR용 temp PNG로 변환 (`DocumentContent`, `close()`는 OCR PNG만 삭제 · 원본 localTemp는 `OcrService`가 별도 삭제)
6. 1차 전사(마크다운, vision file 업로드 → 완료 후 file id 삭제 시도) → 2차 JSON 추출 → `OcrResultParser` 파싱
7. 파일별 `OcrExtractItemRes` 목록 반환 (`OcrExtractRes`)

### 2.3 AI 호출

- **클라이언트**: `OpenAiClient`
- **방식**: `/v1/files`(이미지 업로드) + `/v1/responses`(이미지 + 텍스트 프롬프트) — 1차 전사 / 2차 JSON(텍스트만)
- **프롬프트**: `OcrPromptFactory` — 템플릿 컬럼 힌트 + 표준 필드 키 목록
- **파싱**: `OcrResultParser` — markdown code block 제거 후 Jackson 파싱
- **정리**: 1차 전사 후 OpenAI vision `file_id` 삭제 시도(실패 시 로그만, OCR 결과는 유지)

### 2.4 표준 OCR 필드

| 문서 | JSON 키 |
|------|---------|
| B/L | `invoiceNo`, `blNo`, `weight`, `pieces`, `shipper`, `consignee`, `type` |
| Invoice | `invoiceNo`, `materialNo`, `quantity`, `uom`, `unitPrice`, `coo`, `invoiceTotal`, `hsCode`, `exporter`, `consignee`, … |
| P/L | `invoiceNo`, `pieces` |

### 2.5 특징 · extract ↔ upload 필드 매핑

- **DB에 저장하지 않음** — 응답으로만 반환
- `_BL`: `billOfLandingOcr[]` (invoiceNo별 배열, 단일 객체·flat도 허용)
- `_INV`: `invoiceOcr[]`
- `_IP`: `invoiceOcr` 필수 파싱, `packingListOcr[]`는 **선택**(P/L 정보가 있을 때만)
- `_PL`: `packingListOcr[]`

| `POST /api/ocr` (`OcrExtractItemRes`) | `POST /api/ocr/upload` (`ocrResults`) |
|----------------------------------------|----------------------------------------|
| `billOfLandingOcr` | `billOfLanding` |
| `invoiceOcr` | `invoice` |
| `packingListOcr` | `packingList` |

필드 rename 없이 FE가 위 표대로 매핑한다 (`buildExtractDraftFromOcrResult` 등).

---

## 3. 업로드 및 저장 (`POST /api/ocr/upload`)

### 3.1 요청

| 파라미터 | 필수 | 설명 |
|----------|------|------|
| `blFile` | X* | B/L 파일 (`_BL` 접미사) |
| `invFile` | X* | Invoice 단독 파일 (`_INV` 접미사). `_IP`로 보내면 ipFile로 호환 처리 |
| `ipFile` | X* | Invoice+P/L 합본 (`_IP` 접미사) |
| `plFile` | X* | P/L 파일 (`_PL` 접미사) |
| `ocrResults` | O | JSON — 업로드한 파일에 대응하는 OCR 결과 |
| `companyId` | X | 업체 PK. 미입력 시 공통 룰만 판정, `progress_status.company_id = null` |

\* `blFile`, `invFile`, `ipFile`, `plFile` 중 **최소 1개** 필수

`ocrResults` 구조 (`ShippingDocumentUploadOcrReq`) — **배열** (단일 객체도 `ACCEPT_SINGLE_VALUE_AS_ARRAY`로 허용):

```json
{
  "billOfLanding": [ { "invoiceNo": "...", "blNo": "...", ... } ],
  "invoice": [
    {
      "invoiceNo": "...",
      "invoiceTotal": "...",
      "exporter": "...",
      "consignee": "...",
      "lines": [ { "materialNo": "...", "quantity": "...", ... } ]
    }
  ],
  "packingList": [ { "invoiceNo": "...", "pieces": "..." } ]
}
```

| 업로드 파일 | `ocrResults` 필드 | 필수 |
|-------------|-------------------|------|
| `blFile` | `billOfLanding[]` | 파일 있으면 필수 |
| `invFile` / `ipFile` | `invoice[]` | 파일 있으면 필수 |
| `plFile` | `packingList[]` | 파일 있으면 필수 |
| `ipFile` | `packingList[]` | **선택** (P/L OCR 있을 때만) |

- 파일 없이 해당 OCR만 보낼 수 없음
- `billOfLanding[]` / `packingList[]`: 동일 `invoiceNo` 중복 → `INVALID_PARAMETER`
- `invoice[]`: 같은 `invoiceNo` 라인은 그룹으로 합침 (거부하지 않음)
- 포함된 OCR의 `invoiceNo`는 **null/빈 값 불가** (`E400012`)

### 3.2 저장 처리 (`ShippingDocumentUploadService`)

문서 유형별로 invoiceNo 수만큼 `shipping_documents`를 복제 저장합니다.

1. 파일명으로 BL / INV / IP / PL 검증
2. 첫 invoiceNo: store, 이후: duplicate → `shipping_documents` **INSERT** (`ocrStatus=COMPLETED`)
3. 해당 OCR 테이블 **UPSERT** (`invoice_no` 기준)
4. **IP**: invoice OCR 있는 invoiceNo → INV 행; packingList OCR 있을 때만 PL 행  
   packingList-only invoiceNo → **PL 행만** 생성
5. 동일 트랜잭션에서 `validateAfterUpload` (AI 룰 판정)

응답: `billOfLanding` / `invoice` / `invoicePl` / `packingList` 각각 **생성 문서 배열**, `uploadedCount`(파일 part 수), `documentCount`(shipping_documents 건수).

#### OCR UPSERT 규칙

| 테이블 | 매칭 키 | 동작 |
|--------|---------|------|
| `bill_of_landing_ocr` | `invoice_no` (최신 1건) | 있으면 UPDATE, 없으면 INSERT |
| `invoice_ocr` (+ material) | `invoice_no` | 헤더 UPSERT, material 전량 교체 |
| `packing_list_ocr` | `invoice_no` (최신 1건) | 있으면 UPDATE, 없으면 INSERT |

UPSERT 시 `shipping_documents_id`는 **이번에 새로 INSERT한 문서 ID**로 갱신됩니다.

#### 이전 `shipping_documents` 처리

- 이전 `shipping_documents_id`와 새 ID가 다르고
- 다른 OCR 행이 그 ID를 참조하지 않으면
- 이전 `shipping_documents`의 `is_delete = 1` (소프트 삭제)
- **디스크 파일은 삭제하지 않음**

---

## 4. 룰 검증 (`ShippingDocumentValidationService`)

업로드 저장이 끝난 뒤 **같은 트랜잭션**에서 `validateAfterUpload(ocrResults, companyId, member)`가 호출됩니다.

### 4.1 invoice_no 수집

`ocrResults`에 포함된 OCR 객체에서 `invoiceNo`를 수집합니다.

- `billOfLanding`, `invoice`, `packingList` 각각 확인
- **중복 제거** (`LinkedHashSet`)
- 서로 다른 `invoice_no`가 있으면 **각각 별도 판정**

### 4.2 소스 데이터 묶음 (`loadContext`)

`invoice_no` 하나당 DB에서 아래 데이터를 조회해 하나의 JSON 묶음으로 만듭니다.

| 소스 | 조회 조건 | 비고 |
|------|-----------|------|
| `bill_of_landing_ocr` | `invoice_no = ?` | 최신 1건 (`ORDER BY id DESC`) |
| `invoice_ocr` | `invoice_no = ?` | 전체 행 |
| `packing_list_ocr` | `invoice_no = ?` | 전체 행 |
| `daily_report_data` | `delivery_no = ?` | `delivery_no` = Invoice No. |

> 업로드에 INV/P/L이 없어도, **DB에 같은 `invoice_no`로 저장된 기존 데이터**가 묶음에 포함됩니다.

### 4.3 적용 룰 조회

`CompanyRuleMapper.findApplicableRules(companyId)`

| `companyId` | 조회 범위 |
|-------------|-----------|
| `null` | `rule.company_id IS NULL` (공통 룰만) |
| 값 있음 | 공통 룰 + 해당 업체 룰 (`company_id IS NULL OR company_id = ?`) |

### 4.4 progress_status UPSERT

`invoice_no`로 기존 행 조회:

- **있으면** — 기존 `id` 유지, B/L No.·업체·업로더 등 갱신 준비
- **없으면** — `INSERT` (초기 `risk_score=0`, `degree=D0`, `status=WAITING`)

판정 완료 후 `updateProgressStatusAfterEvaluation`으로 최종 값 반영.

| 필드 | 설정 |
|------|------|
| `invoice_no` | 묶음 기준 |
| `bill_of_landing_number` | B/L OCR `blNo` → 없으면 기존값 → 없으면 `null` (nullable) |
| `company_id` | 요청 `companyId` (nullable) |
| `company_name` | `daily_report_data.ship_to_name` (`delivery_no = invoice_no`), 없으면 `null` |
| `risk_score` | IN_RANGE 룰의 `risk_score` 합 |
| `degree` | `danger_degree` 기준 (아래 4.7) |
| `status` | `degree`가 `D0`이면 `AUTO`, 그 외(`D1`~`D3`)이면 `WAITING` |
| `validation_datetime` | `NOW()` |
| `uploader_id` | 로그인 사용자 |

### 4.5 룰별 AI 판정

각 `rule`에 대해:

1. `RuleEvaluationPromptFactory` — `condition`, `detail`, `purpose` + 소스 데이터 JSON
2. `OpenAiClient.askText()` — 텍스트 전용 GPT 호출
3. `RuleEvaluationResultParser` — 응답 JSON 파싱

**기대 응답 형식:**

```json
{
  "decision": "IN_RANGE",
  "reason": "판정 사유 (한국어)"
}
```

- `decision`: `IN_RANGE` | `OUT_OF_RANGE`
- 판정에 필요한 데이터가 없으면 `OUT_OF_RANGE` + 사유 기록

### 4.6 rule_decision_result 저장

1. 해당 `progress_status_id`의 기존 판정 **전체 삭제**
2. 룰별 결과 **일괄 INSERT**

| 컬럼 | 값 |
|------|-----|
| `progress_status_id` | upsert된 progress_status PK |
| `rule_id` | `rule.id` (PK) |
| `decision` | `IN_RANGE` / `OUT_OF_RANGE` |
| `reason` | AI 판정 사유 |

### 4.7 Risk Score · 등급 · 상태

**Risk Score 합산** (`WorkProgressService` 목록/상세와 동일 원칙)

- `decision = IN_RANGE`인 룰만 합산
- `risk_score` 합 = 각 룰 `risk_score` 누적
- 가중 합 = `risk_score × weight` 누적 (등급 판단용)

**위험도 등급** (`DangerDegreeResolver`)

1. `companyId`가 있으면 업체별 `danger_degree` 조회
2. boundary가 없으면 공통(`company_id IS NULL`) `danger_degree` 사용
3. D3 → D2 → D1 → D0 순으로 검사
4. `risk_score >= score_boundary` **또는** `weightedScore >= weight_boundary`이면 해당 등급
5. 매칭 없으면 `D0`

**업무 상태**

| 조건 | `progress_status.status` |
|------|--------------------------|
| `degree` = `D0` | `AUTO` |
| `degree` = `D1` ~ `D3` | `WAITING` |

> `OUT_OF_RANGE` 룰 건수와 무관하게, 위험도 등급(`degree`)만으로 상태가 결정됩니다.

### 4.8 업로드 API 응답 (`ruleEvaluations`)

```json
{
  "uploadedCount": 2,
  "documentCount": 2,
  "billOfLanding": [ { "...": "..." } ],
  "invoice": [ { "...": "..." } ],
  "ruleEvaluations": [
    {
      "invoiceNo": "INV-001",
      "progressStatusId": 10,
      "evaluatedRuleCount": 5,
      "outOfRangeCount": 1,
      "riskScore": 12.00,
      "degree": "D1",
      "status": "WAITING"
    }
  ]
}
```

---

## 5. 데이터 관계도

```mermaid
erDiagram
    shipping_documents ||--o| bill_of_landing_ocr : shipping_documents_id
    shipping_documents ||--o| invoice_ocr : shipping_documents_id
    shipping_documents ||--o| packing_list_ocr : shipping_documents_id

    progress_status ||--|{ rule_decision_result : progress_status_id
    rule ||--|{ rule_decision_result : rule_id

    progress_status {
        string invoice_no PK_논리키
        string bill_of_landing_number nullable
        long company_id nullable
        decimal risk_score
        string degree
        string status
    }

    daily_report_data {
        string delivery_no
    }
```

**invoice_no 연결**

- `bill_of_landing_ocr.invoice_no`
- `invoice_ocr.invoice_no`
- `packing_list_ocr.invoice_no`
- `daily_report_data.delivery_no` (= Invoice No.)
- `progress_status.invoice_no` (업무 진행 허브)

---

## 6. 주요 클래스 / 파일

| 구분 | 클래스 | 역할 |
|------|--------|------|
| API | `OcrController` | OCR·업로드 엔드포인트 |
| OCR | `OcrService` | GPT OCR 추출 |
| OCR | `OcrPromptFactory`, `OcrResultParser`, `OcrTemplatePromptLoader` | 프롬프트·파싱·템플릿 |
| 업로드 | `ShippingDocumentUploadService` | 파일 저장, OCR UPSERT |
| 검증 | `ShippingDocumentValidationService` | 룰 판정 오케스트레이션 |
| 검증 | `RuleEvaluationPromptFactory`, `RuleEvaluationResultParser` | 룰 AI 프롬프트·파싱 |
| 검증 | `DangerDegreeResolver` | D0~D3 등급 산출 |
| AI | `OpenAiClient` | `askWithImages`(OCR), `askText`(룰 판정) |
| Mapper | `ProgressStatusMapper`, `RuleDecisionResultMapper` | progress·판정 저장 |
| Mapper | `OriginDataComparisonMapper` | OCR·DR 소스 조회 |
| Mapper | `CompanyRuleMapper.findApplicableRules` | 적용 룰 목록 |

---

## 7. 업무 진행 현황 조회 (참고)

저장된 결과는 별도 API로 조회합니다.

| API | 설명 |
|-----|------|
| `GET /api/progress` | `progress_status` 목록 (`company_name`, `risk_score`, `degree`, `status` 등) |
| `GET /api/progress/{id}/detail` | Rule 판정 + 원본 데이터 비교 |

상세 화면의 **원본 데이터 비교**(`OriginDataVerifier`)는 조회 시점에 결정론적으로 실행되며, 업로드 시 룰 AI 판정과는 **별도 경로**입니다.

---

## 8. 에러 코드 (주요)

| 코드 | 상황 |
|------|------|
| `E400012` | OCR 결과 `invoiceNo` 누락 |
| `BLANK_FILE` | 파일 없음 |
| `INVALID_PARAMETER` | 파일↔OCR 불일치, 문서 유형 불일치 등 |
| `API_CALL_FAILED` | OpenAI 호출 실패 |
| `API_INVALID_RESPONSE` | GPT 응답 JSON 파싱 실패 |

---

## 9. 운영 DB 참고

아래 컬럼이 없으면 DDL 추가가 필요할 수 있습니다.

```sql
-- shipping_documents 소프트 삭제
ALTER TABLE shipping_documents
    ADD COLUMN is_delete TINYINT NOT NULL DEFAULT 0;

-- 룰 판정 사유
ALTER TABLE rule_decision_result
    ADD COLUMN reason VARCHAR(500) NULL;

-- progress_status B/L No. nullable (B/L 없이 INV만으로도 업무 생성 가능)
ALTER TABLE progress_status
    MODIFY COLUMN bill_of_landing_number VARCHAR(255) NULL;
```

---

## 10. 프론트엔드 연동 요약

일반적인 화면 흐름 (`useShippingDocumentOcrSession`):

1. 템플릿 선택 후 `POST /api/ocr`로 추출
2. 사용자가 추출 데이터 확인·수정
3. `POST /api/ocr/upload`로 파일 + `ocrResults` (+ 선택적 `companyId`) 저장
4. `ruleEvaluations`로 판정 요약 확인
5. 업무 진행 현황 화면에서 `GET /api/progress`로 목록 확인

---

*문서 기준: `ctl_backend` 현재 구현. 변경 시 이 파일을 함께 갱신하는 것을 권장합니다.*
