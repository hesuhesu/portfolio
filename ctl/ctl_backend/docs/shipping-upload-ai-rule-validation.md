# 선적 서류 업로드 시 AI 룰 검증 동작 (`POST /api/ocr/upload`)

`OcrController.upload` → `ShippingDocumentUploadService.upload` → `RuleEvaluationService.evaluateAfterUpload` 흐름 중, **파일·OCR 저장이 끝난 뒤 자동으로 실행되는 AI 룰 검증**을 현재 구현 기준으로 정리한 문서입니다.

> 관련 문서: [선적 서류 업로드 전체 흐름](./shipping-document-upload-flow.md), [OCR 및 룰 검증 개요](./ocr-and-rule-validation.md)

---

## 1. 한 줄 요약

업로드 API는 **파일 저장 + OCR DB 반영**이 끝나면, `ocrResults`에 등장하는 **invoice_no마다** DB에 쌓인 B/L·Invoice·P/L·Daily Report 데이터를 묶어 **등록된 룰을 GPT에 하나씩 질의**하고, 결과를 `rule_decision_result`에 저장한 뒤 `progress_status`(위험도·업무 상태)를 갱신합니다.

---

## 2. 전체 흐름 (업로드 ~ 룰 검증)

클라이언트는 보통 **2단계**로 호출합니다.

| 단계 | API | 역할 |
|------|-----|------|
| 1 | `POST /api/ocr` | PDF/이미지 → GPT OCR 추출 (DB 저장 없음) |
| 2 | `POST /api/ocr/upload` | 파일 + 사용자가 확인한 OCR JSON 저장 + **AI 룰 검증** |

```mermaid
sequenceDiagram
    participant Client
    participant Upload as ShippingDocumentUploadService
    participant Storage as FileStorageService
    participant DB as Database
    participant Rule as RuleEvaluationService
    participant GPT as OpenAI (askText)

    Client->>Upload: multipart (files + ocrResults + companyId)

    Note over Upload: 사전 검증 (invoiceNo, 승인완료 여부 등)
    Upload->>Storage: 파일 저장
    Upload->>DB: shipping_documents INSERT
    Upload->>DB: OCR 테이블 UPSERT (B/L, INV, PL)

    Upload->>Rule: evaluateAfterUpload(ocrResults, companyId, member)

    loop invoice_no 별 1회
        Rule->>DB: 소스 데이터 조회 (B/L, INV, PL, Daily Report)
        Rule->>DB: 적용 룰 목록 조회
        Rule->>DB: progress_status UPSERT 준비
        Rule->>DB: 기존 rule_decision_result DELETE

        loop 룰 1건당 1회 GPT 호출
            Rule->>GPT: 룰 조건 + 소스 데이터 JSON
            GPT-->>Rule: { decision, reason }
        end

        Rule->>DB: rule_decision_result INSERT
        Rule->>DB: progress_status UPDATE (risk_score, degree, status)
    end

    Upload-->>Client: ShippingDocumentUploadRes (+ ruleEvaluations)
```

### 중요한 특성

| 항목 | 내용 |
|------|------|
| **트랜잭션** | `@Transactional` — 파일 저장·OCR·룰 판정이 **한 트랜잭션** |
| **실행 시점** | OCR UPSERT **이후** `RuleEvaluationService.evaluateAfterUpload()` 호출 |
| **판정 데이터 출처** | 요청 `ocrResults`가 아니라 **DB에 저장된 OCR + Daily Report + Part Master** (`loadContext`) |
| **GPT 호출 방식** | OCR과 달리 **이미지 없음**, `OpenAiClient.askText()` (텍스트 프롬프트만) |
| **룰 1건 = GPT 1회** | 룰이 8개면 invoice_no당 GPT API **8번** 호출 |

---

## 3. 룰 검증이 시작되기 전 (업로드 사전 검증)

룰 검증에 들어가기 전에 `ShippingDocumentUploadService`에서 아래를 먼저 검사합니다.

| 검증 | 실패 시 |
|------|---------|
| `ocrResults` null | `MISSING_REQUIRED_FIELD` |
| B/L·Invoice·P/L OCR의 `invoiceNo` 빈 값 | `OCR_INVOICE_NO_REQUIRED` |
| 해당 `invoice_no`가 이미 `progress_status.status = COMPLETE` | `ALREADY_APPROVE_DATA` |
| 파일 part 최소 1개 | `INVALID_PARAMETER` |
| 올린 파일 종류 ↔ `ocrResults` 필드 짝 맞음 | `MISSING_REQUIRED_FIELD` 등 |

이 단계를 통과해야 파일 저장과 룰 검증이 진행됩니다.

---

## 4. invoice_no 기준으로 묶기

### 4.1 어떤 invoice_no가 판정 대상인가?

`ShippingDocumentUploadInvoiceNoSupport.collectInvoiceNos(ocrResults)`가 **이번 요청의 OCR JSON**에서 번호를 수집합니다.

| 출처 | 수집 위치 |
|------|-----------|
| B/L | `ocrResults.billOfLanding.invoiceNo` |
| Invoice | `ocrResults.invoice[].invoiceNo` (그룹 헤더) |
| P/L | `ocrResults.packingList.invoiceNo` |

- **중복 제거** (`LinkedHashSet`) — 같은 번호는 1번만 판정
- **서로 다른 invoice_no가 여러 개**면 `ruleEvaluations` 배열에 **건수만큼** 결과 반환

### 4.2 예시

```json
{
  "billOfLanding": { "invoiceNo": "INV-001", ... },
  "invoice": [
    { "invoiceNo": "INV-001", "lines": [...] },
    { "invoiceNo": "INV-002", "lines": [...] }
  ],
  "packingList": { "invoiceNo": "INV-001", "pieces": "6" }
}
```

→ `INV-001`, `INV-002` 두 묶음으로 **각각** 룰 판정 1회씩 실행 (총 2회 루프).

---

## 5. invoice_no 1건당 처리 순서 (`evaluateInvoiceGroup`)

`RuleEvaluationService`가 invoice_no 하나에 대해 아래 순서로 처리합니다.

```
1. loadContext(invoiceNo)        → DB에서 소스 데이터 묶음 조회
2. findApplicableRules(companyId) → 적용 룰 목록 조회
3. upsertProgressStatus(...)      → progress_status 행 준비 (없으면 INSERT)
4. deleteByProgressStatusId(...)  → 이전 룰 판정 결과 전체 삭제
5. for (각 rule)                  → GPT 판정 + 점수 누적
6. insertRuleDecisionResults(...) → 룰별 판정 일괄 저장
7. updateProgressStatusAfterEvaluation(...) → 위험도·상태 최종 반영
8. ShippingDocumentRuleEvaluationRes 반환
```

---

## 6. 소스 데이터 묶음 (`RuleEvaluationContext`)

GPT에게 넘기는 데이터는 **요청 JSON이 아니라 DB 조회 결과**입니다.  
방금 업로드로 UPSERT된 OCR도 포함됩니다 (판정은 저장 이후 실행).

`invoice_no = ?` 기준으로 아래를 조회해 하나의 JSON으로 합칩니다.

| 키 | DB 테이블 | 조회 조건 | 비고 |
|----|-----------|-----------|------|
| `billOfLanding` | `bill_of_landing_ocr` | `invoice_no = ?` | 최신 1건 (`ORDER BY id DESC LIMIT 1`) |
| `invoices` | `invoice_ocr` + `invoice_ocr_material` | `invoice_no = ?` | **라인 전체** (자재 단위 JOIN) |
| `packingLists` | `packing_list_ocr` | `invoice_no = ?` | 해당 번호 전체 행 |
| `dailyReports` | `daily_report_data` | `delivery_no = ?` | `delivery_no` = invoice_no 로 매칭 |
| `partMasters` | `part_master` | `company_id = ?` AND Invoice `materialNo` 목록 | `companyId`가 있고 품번이 있을 때만 조회 |

GPT 프롬프트에 들어가는 형태 (`toDocumentMap()`):

```json
{
  "invoiceNo": "815835721",
  "billOfLanding": { "blNo": "...", "weight": "...", "pieces": "...", ... },
  "invoices": [
    { "materialNo": "...", "quantity": "...", "unitPrice": "...", "exporter": "...", ... }
  ],
  "packingLists": [
    { "invoiceNo": "...", "pieces": "6" }
  ],
  "dailyReports": [
    { "deliveryNo": "...", "materialNo": "...", "qty": "...", "shipToName": "...", ... }
  ],
  "partMasters": [
    { "materialNumber": "...", "materialName": "...", "hs": "...", "status": "1", ... }
  ]
}
```

### 왜 DB를 다시 읽나?

- 이번 업로드로 갱신된 OCR이 반영된 **최종 상태**로 판정하기 위함
- BL만 올렸어도 **이전에 저장된 INV/P/L**이 같은 `invoice_no`로 있으면 묶음에 포함되어 **교차 검증** 가능

---

## 7. 어떤 룰이 적용되나? (`findApplicableRules`)

`CompanyRuleMapper.findApplicableRules(companyId)` — `rule` 테이블 조회

| 요청 `companyId` | 조회 범위 |
|------------------|-----------|
| `null` (미입력) | `company_id IS NULL` 인 **공통 룰만** |
| 값 있음 | 공통 룰 + 해당 업체 룰 (`company_id IS NULL OR company_id = ?`) |

정렬: 공통 룰 먼저 → 업체 룰, 그 안에서 `id ASC`.

### 룰 1건의 필드 (`Rule`)

| 필드 | GPT·판정에서 쓰는 용도 |
|------|------------------------|
| `ruleId` | 룰 식별자 (문자열, 예: `R-001`) |
| `condition` | **주 판정 기준** (통과/이탈 조건) |
| `detail` | 보조 설명 |
| `purpose` | 보조 설명 |
| `riskScore` | 이탈 시 합산되는 점수 |
| `weight` | 이탈 시 `riskScore × weight` 가중 합산 |
| `companyId` | null = 공통 룰 |

---

## 8. progress_status 준비 (`upsertProgressStatus`)

룰 판정 전에 `invoice_no`로 `progress_status` 행을 준비합니다.

| 경우 | 동작 |
|------|------|
| 기존 행 있음 | 기존 `id` 유지, B/L No·업체·업로더 등만 갱신 준비 |
| 기존 행 없음 | `INSERT` (초기 `risk_score=0`, `degree=D0`, `status=WAITING`) |

판정이 끝난 뒤 `updateProgressStatusAfterEvaluation`으로 아래를 최종 반영합니다.

| 컬럼 | 설정 로직 |
|------|-----------|
| `invoice_no` | 묶음 기준 키 |
| `bill_of_landing_number` | B/L OCR `blNo` → 없으면 기존값 유지 |
| `company_id` | 요청 `companyId` (nullable) |
| `company_name` | **이번 요청** `ocrResults.invoice[]` 중 같은 `invoiceNo`의 `consignee` |
| `risk_score` | **OUT_OF_RANGE** 룰의 `risk_score` 합 (아래 10절) |
| `degree` | `danger_degree` 경계값으로 산출 (D0~D3) |
| `status` | `degree == D0` → `AUTO`, 그 외 → `WAITING` |
| `validation_datetime` | `NOW()` |
| `uploader_id` | 로그인 사용자 |

---

## 9. 룰별 AI 판정 (핵심)

### 9.1 처리 코드

```text
RuleEvaluationService.evaluateRule(rule, context)
  → RuleEvaluationPromptFactory.build(rule, context)   // 프롬프트 생성
  → OpenAiClient.askText(prompt)                       // GPT 텍스트 호출
  → RuleEvaluationResultParser.parse(rawResponse)      // JSON 파싱
```

### 9.2 GPT 프롬프트 구성 (`RuleEvaluationPromptFactory`)

프롬프트는 대략 아래 구조입니다.

1. **역할**: 관세·무역 서류 컴플라이언스 평가자
2. **룰 메타데이터**: `ruleId`, `condition`, `detail`, `purpose`
3. **소스 데이터 JSON**: 6절의 `RuleEvaluationContext` 전체
4. **판정 지침**
   - `condition`을 **1차 통과/이탈 기준**으로 사용
   - B/L, Invoice, P/L, Daily Report를 **함께** 비교
   - Daily Report의 `delivery_no` = `invoice_no` 로 대응
   - 판정에 필요한 데이터가 없으면 → **`OUT_OF_RANGE`** + 무엇이 빠졌는지 reason에 기술
5. **응답 형식**: JSON만 (마크다운 금지)

### 9.3 GPT가 반환해야 하는 JSON

```json
{
  "decision": "IN_RANGE",
  "reason": "B/L 수량과 Invoice 수량이 일치합니다."
}
```

| `decision` | 의미 | 파서가 인식하는 값 |
|------------|------|-------------------|
| `IN_RANGE` | 조건 충족 (정상) | `IN_RANGE`, `IN RANGE`, `PASS` |
| `OUT_OF_RANGE` | 조건 이탈 (오류) | `OUT_OF_RANGE`, `OUT OF RANGE`, `FAIL` |

- `reason`: 한국어 1~2문장 (GPT 생성)
- 파싱 실패 시 → `API_INVALID_RESPONSE` 예외 (업로드 전체 롤백)

### 9.4 판정 결과 저장 (`rule_decision_result`)

룰 판정 **시작 전** 해당 `progress_status_id`의 기존 결과를 **전부 DELETE**한 뒤, 이번 판정 결과를 **일괄 INSERT**합니다.

| 저장 컬럼 | 값 |
|-----------|-----|
| `progress_status_id` | progress_status PK |
| `rule_id` | 룰의 `ruleId` (문자열) |
| `decision` | `IN_RANGE` / `OUT_OF_RANGE` |
| `reason` | AI 판정 사유 |
| `condition`, `risk_score`, `weight`, `detail`, `purpose`, `company_id` | **판정 시점 스냅샷** (룰 정의가 나중에 바뀌어도 이력 유지) |

> **모든 룰**의 판정 결과가 저장됩니다 (IN_RANGE / OUT_OF_RANGE 모두).

---

## 10. Risk Score · 위험도 등급 · 업무 상태

### 10.1 Risk Score 합산

**`OUT_OF_RANGE`(이탈)인 룰만** 점수에 반영됩니다.

```text
riskScoreSum     = Σ (이탈 룰의 risk_score)
weightedScoreSum = Σ (이탈 룰의 risk_score × weight)
```

`IN_RANGE` 룰은 `outOfRangeCount`에도 안 들어가고, 점수 합산에도 **포함되지 않습니다**.

### 10.2 위험도 등급 (`DangerDegreeResolver`)

`danger_degree` 테이블의 경계값으로 `D0`~`D3`를 결정합니다.

1. `companyId`가 있으면 **업체별** `danger_degree` 조회
2. 업체 설정에 경계값이 하나도 없으면 **공통** (`company_id IS NULL`) 설정 사용
3. **D3 → D2 → D1 → D0** 순으로 검사 (높은 등급 우선)
4. 아래 **둘 중 하나라도** 만족하면 해당 등급 확정:
   - `riskScoreSum >= score_boundary`
   - `weightedScoreSum >= weight_boundary`
5. 어느 등급에도 해당 없으면 **`D0`**

### 10.3 업무 상태 (`WorkProgressStatus`)

| `degree` | `progress_status.status` | 의미 (업무 관점) |
|----------|--------------------------|------------------|
| `D0` | `AUTO` | 자동 통과 수준 (이탈 점수가 낮음) |
| `D1` ~ `D3` | `WAITING` | 검토 대기 (업무 진행 목록에서 확인 필요) |

> `OUT_OF_RANGE` 건수와 `status`는 **직접 1:1이 아닙니다**.  
> 이탈 룰들의 점수 합이 `danger_degree` 경계를 넘는지로 `degree`가 정해지고, `degree`만으로 `AUTO` / `WAITING`이 결정됩니다.

---

## 11. API 응답 (`ruleEvaluations`)

업로드 응답 `ShippingDocumentUploadRes.ruleEvaluations` — **invoice_no별 요약**

```json
{
  "uploadedCount": 2,
  "documentCount": 2,
  "billOfLanding": [ { "...": "..." } ],
  "invoicePl": [ { "type": "IP", "...": "..." } ],
  "ruleEvaluations": [
    {
      "invoiceNo": "815835721",
      "progressStatusId": 50,
      "evaluatedRuleCount": 8,
      "outOfRangeCount": 2,
      "riskScore": 15.00,
      "degree": "D1",
      "status": "WAITING"
    }
  ]
}
```

| 필드 | 설명 |
|------|------|
| `invoiceNo` | 판정 묶음 기준 번호 |
| `progressStatusId` | 생성·갱신된 `progress_status.id` |
| `evaluatedRuleCount` | GPT에 질의한 룰 수 (= 적용 룰 전체) |
| `outOfRangeCount` | `OUT_OF_RANGE` 판정 수 |
| `riskScore` | 이탈 룰 `risk_score` 합 |
| `degree` | D0~D3 |
| `status` | `AUTO` 또는 `WAITING` |

상세 룰별 사유는 업로드 응답이 아니라 **업무 진행 상세 API** 등에서 `rule_decision_result`를 조회해 확인합니다.

---

## 12. 시나리오 예시

### 시나리오 A — BL + INV 첫 업로드 (`companyId` 지정)

```
요청: blFile, invFile + ocrResults + companyId=10
invoice_no: "INV-001" 1개

1. B/L·INV 파일 저장, OCR UPSERT
2. 룰 조회: 공통 룰 + company_id=10 룰 (예: 8건)
3. DB 묶음: 방금 저장한 B/L + INV (+ Daily Report 있으면 포함)
4. GPT 8회 호출 → rule_decision_result 8행 INSERT
5. 이탈 2건, risk_score 합 12 → degree=D1 → status=WAITING
6. ruleEvaluations 1건 반환
```

### 시나리오 B — PL만 추가 업로드 (같은 invoice_no)

```
기존: INV-001 Invoice OCR만 DB에 있음
요청: plFile + packingList OCR (invoiceNo=INV-001)

1. PL OCR UPSERT
2. 묶음 조회 시 기존 INV + 신규 PL + (있으면) B/L·Daily Report 모두 포함
3. 룰 재판정 → 이전 rule_decision_result DELETE 후 새로 INSERT
4. progress_status 동일 invoice_no 행 UPDATE
```

### 시나리오 C — `companyId` 미입력

```
요청: companyId=null

- 적용 룰: 공통 룰(company_id IS NULL)만
- danger_degree: 공통 경계값만 사용
- progress_status.company_id = null
```

### 시나리오 D — 복수 invoice_no

```
ocrResults.invoice에 INV-001, INV-002 두 그룹

→ evaluateInvoiceGroup 2회
→ GPT 호출 수 = 룰 수 × 2
→ ruleEvaluations 배열 2건
→ progress_status 2행 각각 갱신
```

---

## 13. 데이터 관계도

```mermaid
erDiagram
    progress_status ||--o{ rule_decision_result : progress_status_id
    progress_status {
        string invoice_no PK_유니크_개념
        decimal risk_score
        string degree
        string status
    }
    rule_decision_result {
        string rule_id
        string decision
        string reason
    }
    rule {
        string rule_id
        string condition
        decimal risk_score
        decimal weight
    }
    bill_of_landing_ocr }o--|| shipping_documents : shipping_documents_id
    invoice_ocr }o--|| shipping_documents : shipping_documents_id
    packing_list_ocr }o--|| shipping_documents : shipping_documents_id
```

**판정 시 데이터 흐름**

```text
invoice_no
  ├─ bill_of_landing_ocr (최신 1건)
  ├─ invoice_ocr + invoice_ocr_material (라인 전체)
  ├─ packing_list_ocr (전체)
  ├─ daily_report_data (delivery_no = invoice_no)
  └─ part_master (company_id + Invoice materialNo 목록)
         ↓
   RuleEvaluationContext (JSON)
         ↓
   [룰 1] GPT → rule_decision_result
   [룰 2] GPT → rule_decision_result
   ...
         ↓
   risk_score 합산 → danger_degree → progress_status 갱신
```

---

## 14. 주요 클래스·파일 위치

| 구분 | 클래스 | 역할 |
|------|--------|------|
| 진입 | `OcrController.upload` | multipart 수신 |
| 오케스트레이션 | `ShippingDocumentUploadService` | 저장 후 `evaluateAfterUpload` 호출 |
| 룰 검증 | `RuleEvaluationService` | invoice_no별 룰 루프·DB 반영 |
| 컨텍스트 | `RuleEvaluationContext` | 소스 데이터 JSON 묶음 |
| 프롬프트 | `RuleEvaluationPromptFactory` | GPT 지시문 생성 |
| GPT | `OpenAiClient.askText` | `/v1/responses` 텍스트 호출 |
| 파싱 | `RuleEvaluationResultParser` | `decision` / `reason` 파싱 |
| 등급 | `DangerDegreeResolver` | D0~D3 산출 |
| invoice_no | `ShippingDocumentUploadInvoiceNoSupport` | 요청 OCR에서 번호 수집 |
| 룰 조회 | `CompanyRuleMapper.findApplicableRules` | 공통+업체 룰 |
| 소스 조회 | `OriginDataComparisonMapper` | B/L·INV·PL·Daily Report |
| 응답 DTO | `ShippingDocumentRuleEvaluationRes` | 업로드 응답 요약 |

---

## 15. 자주 묻는 점 (FAQ)

### Q1. OCR API(`/api/ocr`)만 호출하면 룰 검증이 되나요?

**아니요.** `/api/ocr`는 추출만 하고 DB에 저장하지 않습니다. 룰 검증은 **`/api/ocr/upload`에서만** 실행됩니다.

### Q2. 이번에 BL만 올렸는데 Invoice 데이터도 판정에 쓰이나요?

**네.** 같은 `invoice_no`로 DB에 이미 저장된 INV/P/L/Daily Report가 있으면 `loadContext`에 포함됩니다.

### Q3. 룰이 0개면?

GPT 호출 없이 `evaluatedRuleCount=0`, `riskScore=0`, `degree=D0`, `status=AUTO`로 갱신됩니다.

### Q4. GPT가 잘못된 JSON을 주면?

`RuleEvaluationResultParser`에서 예외 → 업로드 트랜잭션 **전체 롤백** (파일·OCR 저장도 취소).

### Q5. `OUT_OF_RANGE`인데 `status`가 `AUTO`일 수 있나요?

**가능합니다.** 이탈 룰이 있어도 `risk_score` 합이 `danger_degree`의 D1 이상 경계에 도달하지 않으면 `degree=D0` → `status=AUTO`입니다.

### Q6. 이미 승인 완료(`COMPLETE`)된 invoice_no는?

업로드 사전 검증에서 `ALREADY_APPROVE_DATA`로 **거부**되며, 룰 검증까지 가지 않습니다.

---

## 16. 구현 시 주의 (기존 문서와 다른 점)

일부 Swagger·구 문서에는 `riskScore`가 **IN_RANGE 룰 합산**으로 적혀 있으나, **현재 코드는 OUT_OF_RANGE(이탈) 룰만 합산**합니다.

```java
// RuleEvaluationService.evaluateInvoiceGroup()
if (aiResult.getDecision() != RuleDecisionType.OUT_OF_RANGE) {
    continue;  // IN_RANGE는 점수 합산 스킵
}
riskScoreSum = riskScoreSum.add(riskScore);
```

`company_name`도 Daily Report가 아니라 **요청 OCR의 Invoice `consignee`**에서 가져옵니다 (`resolveCompanyName`).

이 문서는 **위 코드 동작을 기준**으로 작성되었습니다.

---

## 17. Function Calling 전환 (설계 초안)

스프레드시트 룰( B/L↔P/L, INV↔DR, Part Master, 통관 이력, PO FOC, FTA 등)을 **Function Calling**으로 옮길 때의 API 개수·매핑·AI 프롬프트 초안은 별도 문서에 정리했습니다.

→ [룰 검증 Function Calling 설계](./rule-evaluation-function-calling-design.md)

요약:

| 구분 | 개수 |
|------|------|
| MVP (기존 Verifier 재사용) | **6개** function |
| 전체 (SAP HS·고객마스터·비즈니스 룰 포함) | **9~10개** function |
| 비권장 | 룰 1행 = API 1개 (15개+) |
