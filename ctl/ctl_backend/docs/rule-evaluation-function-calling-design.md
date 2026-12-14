# 룰 검증 Function Calling 설계 (구현 전 프롬프트·API 초안)

업로드 시 AI 룰 검증을 **Function Calling** 방식으로 전환할 때,  
스프레드시트에 정의된 룰(이미지 기준)을 어떤 API로 나누고 AI가 어떻게 호출해야 하는지 정리한 문서입니다.

> **현재 구현 상태:** `RuleEvaluationService`는 룰 1건당 `askText()` + 전체 JSON 컨텍스트 주입 방식.  
> **이 문서:** 구현 없이 설계·프롬프트 초안만 정의.

---

## 1. 설계 원칙

| 원칙 | 설명 |
|------|------|
| **룰 1개 = API 1개 금지** | 스프레드시트 행이 15개여도 API를 15개 만들지 않는다 |
| **비교 로직은 서버** | 숫자 합산, ±10% 변동, HS 6자리 비교 등은 AI가 직접 계산하지 않고 **tool이 계산** |
| **AI 역할** | 어떤 tool을 호출할지 선택 + tool 결과를 `condition`과 대조해 `decision`/`reason` 작성 |
| **기존 Verifier 재사용** | `OriginDataVerifierRegistry` (INV_DR, BL_PL, INV_INTERNAL, PART) 로직을 tool 내부에서 호출 |
| **컨텍스트 1회 로드** | `invoice_no` + `company_id` 기준으로 소스 데이터는 세션 시작 시 1번만 로드 |

### 권장 Function 개수

| 구분 | 개수 | 비고 |
|------|------|------|
| **필수 (MVP)** | **6개** | 기존 DB만으로 대부분 룰 커버 |
| **권장 (전체)** | **9개** | SAP HS·고객마스터·FTA 등 외부/미구현 소스 포함 |
| **비권장** | 15개+ | 룰마다 API 1개 — 유지보수·프롬프트 복잡도 증가 |

---

## 2. Function Catalog (권장 9개)

### F1. `load_evaluation_context`

**역할:** 판정에 필요한 소스 데이터 묶음 로드 (이후 tool들이 공통 참조)

| 항목 | 내용 |
|------|------|
| **호출 시점** | `invoice_no` 그룹 판정 **시작 시 1회** (룰 루프 전 또는 첫 룰에서) |
| **입력** | `invoiceNo`, `companyId`, `progressStatusId`(선택) |
| **출력** | `contextId` + 요약 (B/L·INV 라인 수·DR 행 수·Part Master 매칭 수) |

**로드 대상 (서버 내부)**

- `bill_of_landing_ocr`
- `invoice_ocr` + `invoice_ocr_material`
- `packing_list_ocr`
- `daily_report_data` (`delivery_no` = invoiceNo, 보조로 `track_number` = blNo)
- `part_master` (`company_id` + Invoice `materialNo` 목록)

---

### F2. `compare_bl_pl`

**역할:** B/L ↔ P/L 비교 (`BlPlOriginDataVerifier` 래핑)

| 입력 | `contextId` |
| 출력 | `{ matched, blPieces, plPiecesSum, field: "pieces" }` |

**커버 룰**

- B/L vs P/L CT(수량) 일치 여부

---

### F3. `compare_inv_dr`

**역할:** Invoice ↔ Daily Report 비교 (`InvDrOriginDataVerifier` 래핑)

| 입력 | `contextId`, `fields[]` (선택) |
| 출력 | 헤더·라인별 `{ fieldKey, matched, leftValue, rightValue }` |

**`fields` 예시**

- `material_no`, `quantity`, `uom`, `unit_price`, `extended_price`, `coo`, `invoice_total`, `delivery_match`

**커버 룰**

- 품번 불일치
- 단가 불일치
- 라인별 금액 불일치
- 인보이스 총액 불일치
- (헤더) Invoice No ↔ DR Delivery No

---

### F4. `compare_inv_internal`

**역할:** Invoice 내부 정합성 (`InvInternalOriginDataVerifier` 래핑)

| 입력 | `contextId`, `checks[]` |
| 출력 | `{ lineSum, invoiceTotal, matched, lineDetails[] }` |

**`checks` 예시**

- `line_sum_vs_total` — 라인 합계 = Invoice Total
- `qty_times_unit_price` — 수량 × 단가 = 라인 금액 (라인별)

**커버 룰**

- 라인별 금액 합 = 총액
- 계산 오류 (단가 × 수량)

---

### F5. `compare_part_master`

**역할:** Part Master / HS 비교 (`PartMasterOriginDataVerifier` 래핑)

| 입력 | `contextId`, `materialNo`(선택, 없으면 전체 라인) |
| 출력 | 라인별 `{ materialNo, drHs, invoiceHs, masterHs, matched, masterStatus }` |

**커버 룰**

- 기존 통관 세번 ↔ 파트리스트(Part Master) 세번
- 신규 세번 식별 (Master 미등록 품번)

---

### F6. `compare_customs_history`

**역할:** **과거 통관 이력(Daily Report)** 과 현재 Invoice 비교

| 입력 | `contextId`, `materialNo`, `checkType`, `thresholdPercent`(선택) |
| 출력 | `{ matched, currentValue, historicalValue, deltaPercent, message }` |

**`checkType`**

| 값 | 설명 | 커버 룰 |
|----|------|---------|
| `unit_price_fluctuation` | 동일 품번 과거 단가 대비 ±N% | 기존 통관 단가 ↔ 현재 인보이스 단가 (±10%) |
| `origin_change` | 과거 COO vs 현재 COO | 기존 통관 원산지 ↔ 현재 인보이스 원산지 |
| `hs_change` | 과거 HTS vs 현재 HS | 기존 통관 세번 ↔ 현재 세번 |

> **데이터 소스:** 동일 `materialNo`의 **다른 delivery_no** DR 이력 또는 별도 통관 이력 테이블(추후).  
> MVP에서는 `daily_report_data`만으로 제한 가능 — 이력 없으면 `matched: null`, `message: "이력 없음"`.

---

### F7. `lookup_hs_master`

**역할:** SAP HS Master 6자리 조회 (외부/별도 마스터)

| 입력 | `hsCode`, `digits`(기본 6) |
| 출력 | `{ normalizedHs6, exists, isRequirementCode, description }` |

**커버 룰**

- SAP HS Master 6자리 비교
- 요건 세번 식별

> **현재 DB:** 미구현 — tool은 스텁 또는 별도 `hs_master` 테이블 연동 예정.

---

### F8. `lookup_customer_master`

**역할:** 수입자(Consignee) 등록 여부 — 신규 고객 식별

| 입력 | `contextId`, `consigneeName` |
| 출력 | `{ registered, customerId, matchedName }` |

**커버 룰**

- Invoice 외국 수입자 vs 등록 리스트 (신규 고객)

> **현재 DB:** `company` 외 별도 고객 마스터 없으면 스텁.

---

### F9. `evaluate_business_rule`

**역할:** 조건식·키워드 기반 **비교가 아닌** 룰 평가

| 입력 | `contextId`, `ruleCode`, `params`(선택) |
| 출력 | `{ matched, decisionHint, riskScoreDelta, details }` |

**`ruleCode` 예시**

| ruleCode | 로직 요약 | 커버 룰 |
|----------|-----------|---------|
| `PO_FOC_PAYMENT` | PO 번호가 35/37/45 시작 → 유환, 아니면 무환 (+risk) | PO FOC 유환/무환 |
| `RAM_REIMPORT_EXPORT` | Ram No. 존재 + 문구 조합 | 재수입/재수출 |
| `FTA_APPLICABILITY` | 원산지 + FTA 규칙 테이블 | FTA 적용 여부 |
| `MISSING_INVOICE` | 기대 Invoice vs 실제 업로드 | 누락 Invoice |

**`params` 예시 (PO_FOC_PAYMENT)**

```json
{ "poPrefixes": ["35", "37", "45"], "freeOfChargeRiskScore": 1 }
```

---

### F10. `submit_rule_decision` (종료)

**역할:** 최종 판정 기록 — **룰 1건 처리의 마지막 호출**

| 입력 | `ruleId`, `decision`, `reason`, `evidence[]` |
| 출력 | `{ accepted: true }` |

**`evidence`:** 호출한 tool 이름 + 핵심 결과 요약 (감사 로그용)

---

## 3. 스프레드시트 룰 → Function 매핑

| # | 룰 (요약) | 호출 Function | 비고 |
|---|-----------|---------------|------|
| 1 | B/L vs P/L CT | `compare_bl_pl` | |
| 2 | 품번 불일치 (INV↔DR) | `compare_inv_dr` fields=`material_no` | |
| 3 | 단가 불일치 | `compare_inv_dr` fields=`unit_price` | |
| 4 | 라인별 금액 불일치 | `compare_inv_dr` fields=`extended_price` | |
| 5 | 인보이스 총액 불일치 | `compare_inv_dr` fields=`invoice_total` | |
| 6 | 라인 합 = 총액 | `compare_inv_internal` checks=`line_sum_vs_total` | |
| 7 | 계산 오류 (단가×수량) | `compare_inv_internal` checks=`qty_times_unit_price` | |
| 8 | 신규 고객 | `lookup_customer_master` | 마스터 필요 |
| 9 | 통관 단가 ±10% | `compare_customs_history` checkType=`unit_price_fluctuation` threshold=10 | |
| 10 | 누락 Invoice | `evaluate_business_rule` ruleCode=`MISSING_INVOICE` | |
| 11 | 통관 원산지 ↔ 현재 | `compare_customs_history` checkType=`origin_change` | |
| 12 | 통관 세번 ↔ 파트리스트 | `compare_part_master` | DR HTS vs Master HS |
| 13 | 신규/요건 세번 | `compare_part_master` + `lookup_hs_master` | |
| 14 | SAP HS 6자리 | `lookup_hs_master` digits=6 | |
| 15 | PO FOC 유환/무환 | `evaluate_business_rule` ruleCode=`PO_FOC_PAYMENT` | |
| 16 | Ram No. 재수입/재수출 | `evaluate_business_rule` ruleCode=`RAM_REIMPORT_EXPORT` | |
| 17 | FTA 적용 | `evaluate_business_rule` ruleCode=`FTA_APPLICABILITY` | |

**룰 1건당 평균 tool 호출 수:** 1~3회 (비교 1회 + 비즈니스 룰 0~1회 + `submit_rule_decision` 1회)

---

## 4. 호출 흐름 (invoice_no 1건 기준)

```mermaid
sequenceDiagram
    participant AI as Rule AI Agent
    participant F1 as load_evaluation_context
    participant Fn as compare_* / lookup_* / evaluate_*
    participant F10 as submit_rule_decision

    AI->>F1: invoiceNo, companyId
    F1-->>AI: contextId

    loop 등록된 룰 N건
        AI->>AI: rule.condition 해석 → tool 선택
        AI->>Fn: contextId + rule별 파라미터
        Fn-->>AI: matched / values / hints
        AI->>F10: decision, reason, evidence
        F10-->>AI: accepted
    end
```

---

## 5. AI Agent 프롬프트 (Function Calling용 — 구현 시 `RuleEvaluationPromptFactory`에 반영)

아래 블록을 룰 판정 Agent 시스템 프롬프트로 사용한다.

```text
You are a customs and trade document rule evaluation agent.

Your job is to evaluate ONE rule at a time using server-side tools (function calls).
Do NOT compute numeric comparisons yourself. Always call the appropriate tool and use its result.

## Workflow (strict order)
1. If contextId is not provided, call load_evaluation_context(invoiceNo, companyId) once.
2. Read the rule metadata: ruleId, condition, detail, purpose.
3. Choose the minimum set of tools needed to evaluate the condition.
4. Call tool(s) and wait for results.
5. Map tool results to IN_RANGE or OUT_OF_RANGE based on condition (primary) and detail/purpose (secondary).
6. Call submit_rule_decision(ruleId, decision, reason, evidence).

## Tool selection guide
| If condition relates to... | Call |
|----------------------------|------|
| B/L quantity vs P/L quantity (CT, pieces) | compare_bl_pl |
| Invoice vs Daily Report (part no, price, amount, total, COO) | compare_inv_dr (with fields[]) |
| Invoice line sum, qty×unitPrice | compare_inv_internal (with checks[]) |
| Part Master HS, new HS, DR HS vs master | compare_part_master |
| Past customs unit price ±%, origin change, HS change | compare_customs_history |
| SAP HS 6-digit, requirement HS code | lookup_hs_master |
| New foreign customer / consignee registration | lookup_customer_master |
| PO FOC (35/37/45), Ram No. re-import/export, FTA, missing invoice | evaluate_business_rule (with ruleCode) |

## Decision rules
- decision: "IN_RANGE" or "OUT_OF_RANGE" only.
- If a required tool returns missing data (e.g. no DR rows, no Part Master), treat as OUT_OF_RANGE unless condition explicitly allows missing data.
- reason: concise Korean, 1-2 sentences. Cite which tool and which values differed.
- Never invent values not returned by tools.
- Do not call tools unrelated to the current rule's condition.

## Evidence
- evidence[] must list each tool called and matched: true/false/null.

## Prohibitions
- No direct arithmetic for pass/fail (server tools only).
- No guessing historical customs data.
- No substituting Invoice No. for Delivery No. or B/L No. unless the tool returns that mapping.
```

### 룰 1건당 User 메시지 템플릿

```text
Evaluate this rule for invoice_no={invoiceNo}, company_id={companyId}, context_id={contextId}.

Rule:
- ruleId: {ruleId}
- condition: {condition}
- detail: {detail}
- purpose: {purpose}

Use function calls only. End with submit_rule_decision.
```

---

## 6. API 구현 시 패키지·클래스 초안 (참고만, 미구현)

```
com.ctl.progress.rule.tool
  RuleEvaluationToolRegistry        // OpenAI tools JSON 스키마 등록
  RuleEvaluationToolExecutor        // function name → 서비스 디스패치
  LoadEvaluationContextTool
  CompareBlPlTool                   // → BlPlOriginDataVerifier
  CompareInvDrTool                  // → InvDrOriginDataVerifier
  CompareInvInternalTool            // → InvInternalOriginDataVerifier
  ComparePartMasterTool             // → PartMasterOriginDataVerifier
  CompareCustomsHistoryTool         // 신규
  LookupHsMasterTool                // 신규 (SAP/hs_master)
  LookupCustomerMasterTool          // 신규
  EvaluateBusinessRuleTool          // 신규 (ruleCode 스위치)
  SubmitRuleDecisionTool            // → RuleDecisionResult 누적
```

`RuleEvaluationService.evaluateRule()` 변경 방향:

- `openAiClient.askText(prompt)` → `openAiClient.askWithTools(prompt, tools, executor)` (미구현)
- 룰별 `contextId`는 `evaluateInvoiceGroup` 스코프에서 생성·재사용

---

## 7. MVP vs Phase 2

| Phase | Functions | 커버 룰 |
|-------|-----------|---------|
| **MVP** | F1~F5 + F10 | BL/PL, INV/DR, INV 내부, Part Master (이미지 1~7, 12 일부) |
| **Phase 2** | + F6, F9 | 통관 이력 단가/원산지, PO FOC, Ram, FTA, 누락 Invoice |
| **Phase 3** | + F7, F8 | SAP HS Master, 고객 마스터 |

---

## 8. 현재 구현과의 차이

| 항목 | 현재 | Function Calling 전환 후 |
|------|------|---------------------------|
| 데이터 전달 | 전체 JSON을 프롬프트에 붙임 | `load_evaluation_context` + 필요 시 tool만 |
| 비교 로직 | AI가 JSON 보고 판단 | `compare_*` tool이 Verifier로 계산 |
| GPT 호출 | 룰당 1회 text | 룰당 1~N회 (tool loop) + submit |
| Part Master | 컨텍스트 JSON 포함 (최근 반영) | `compare_part_master` tool |
| 감사 | reason 텍스트만 | evidence[]에 tool 호출 이력 |

---

## 9. OpenAI Tools JSON 스키마 예시 (1개)

```json
{
  "type": "function",
  "name": "compare_inv_dr",
  "description": "Compare Invoice OCR lines with Daily Report rows for the same invoice_no group.",
  "parameters": {
    "type": "object",
    "properties": {
      "contextId": { "type": "string", "description": "Session context from load_evaluation_context" },
      "fields": {
        "type": "array",
        "items": {
          "type": "string",
          "enum": ["material_no", "quantity", "uom", "unit_price", "extended_price", "coo", "invoice_total", "delivery_match"]
        },
        "description": "Fields to compare. Omit to compare all."
      }
    },
    "required": ["contextId"]
  }
}
```

나머지 8개 function도 동일 패턴으로 `RuleEvaluationToolRegistry`에 등록.
