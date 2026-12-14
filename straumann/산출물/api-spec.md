# KMAC API 명세서

> 자동 생성 문서 · 2026-07-01T02:41:53.475Z

- **제목**: CTL API
- **버전**: 1.0.0
- **서버**: http://localhost:9744/ctl

## 목차

- [공통 룰 관리](#%EA%B3%B5%ED%86%B5-%EB%A3%B0-%EA%B4%80%EB%A6%AC)
- [기본](#%EA%B8%B0%EB%B3%B8)
- [내정보 API](#%EB%82%B4%EC%A0%95%EB%B3%B4-API)
- [대시보드 API](#%EB%8C%80%EC%8B%9C%EB%B3%B4%EB%93%9C-API)
- [데일리 리포트 API](#%EB%8D%B0%EC%9D%BC%EB%A6%AC-%EB%A6%AC%ED%8F%AC%ED%8A%B8-API)
- [룰 관리](#%EB%A3%B0-%EA%B4%80%EB%A6%AC)
- [사용자 관리 API](#%EC%82%AC%EC%9A%A9%EC%9E%90-%EA%B4%80%EB%A6%AC-API)
- [승인 처리 API](#%EC%8A%B9%EC%9D%B8-%EC%B2%98%EB%A6%AC-API)
- [업무 진행 현황 API](#%EC%97%85%EB%AC%B4-%EC%A7%84%ED%96%89-%ED%98%84%ED%99%A9-API)
- [업체 지시사항](#%EC%97%85%EC%B2%B4-%EC%A7%80%EC%8B%9C%EC%82%AC%ED%95%AD)
- [요청사항(지시사항) 관리](#%EC%9A%94%EC%B2%AD%EC%82%AC%ED%95%AD(%EC%A7%80%EC%8B%9C%EC%82%AC%ED%95%AD)-%EA%B4%80%EB%A6%AC)
- [인증/인가 API](#%EC%9D%B8%EC%A6%9D%2F%EC%9D%B8%EA%B0%80-API)
- [전체 판단로그](#%EC%A0%84%EC%B2%B4-%ED%8C%90%EB%8B%A8%EB%A1%9C%EA%B7%B8)
- [템플릿 관리](#%ED%85%9C%ED%94%8C%EB%A6%BF-%EA%B4%80%EB%A6%AC)
- [특이사항(판단로그) 관리](#%ED%8A%B9%EC%9D%B4%EC%82%AC%ED%95%AD(%ED%8C%90%EB%8B%A8%EB%A1%9C%EA%B7%B8)-%EA%B4%80%EB%A6%AC)
- [파트마스터 관리](#%ED%8C%8C%ED%8A%B8%EB%A7%88%EC%8A%A4%ED%84%B0-%EA%B4%80%EB%A6%AC)
- [OCR API](#OCR-API)

---

## 공통 룰 관리

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/rules` | 공통룰 목록 조회 |
| POST | `/api/rules` | 공통룰 단일 등록 |
| PUT | `/api/rules` | 공통룰 단일 수정 |
| DELETE | `/api/rules/{id}` | 공통룰 단일 삭제 |
| GET | `/api/rules/danger-degrees` | 공통 위험도 등급 조회 |
| PUT | `/api/rules/danger-degrees` | 공통 위험도 등급 저장 |
| PUT | `/api/rules/risk-weights` | 공통룰 Risk Score·가중치 일괄 수정 |

### GET /api/rules

- **요약**: 공통룰 목록 조회
- **설명**: 공통룰(company_id IS NULL) 목록을 페이징 조회합니다.
검색어로 검증조건·상세·목적 검색, 정렬을 지원합니다.

- **operationId**: `getCommonRules`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| searchKeyword | query | string | N | 검색어 (검증조건, 상세, 목적) |
| page | query | integer int32 | N | 페이지 번호 |
| size | query | integer int32 | N | 페이지 크기 |
| sortBy | query | string | N | 정렬 필드 (id, ruleId, condition, detail, purpose,<br>riskScore, weight, createdAt)<br> |
| sortDirection | query | string | N | 정렬 방향 (ASC, DESC) |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/rules

- **요약**: 공통룰 단일 등록
- **설명**: 공통룰을 등록합니다. ruleId는 유니크해야 합니다.
- **operationId**: `createCommonRule`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| ruleId | string | Y | Rule ID |
| condition | string | Y | 검증조건 |
| riskScore | number | Y | Risk Score |
| weight | number | Y | 가중치 |
| detail | string | N | 상세 |
| purpose | string | N | 목적 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### PUT /api/rules

- **요약**: 공통룰 단일 수정
- **설명**: 공통룰 정보를 수정합니다.
- **operationId**: `updateCommonRule`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| id | integer int64 | Y | 룰 PK |
| ruleId | string | Y | Rule ID |
| condition | string | Y | 검증조건 |
| riskScore | number | Y | Risk Score |
| weight | number | Y | 가중치 |
| detail | string | N | 상세 |
| purpose | string | N | 목적 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### DELETE /api/rules/{id}

- **요약**: 공통룰 단일 삭제
- **설명**: 공통룰을 삭제합니다.
- **operationId**: `deleteCommonRule`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/rules/danger-degrees

- **요약**: 공통 위험도 등급 조회
- **설명**: 공통 위험도 등급(D0~D3)을 조회합니다. 없는 등급은 기본값으로 자동 등록됩니다.
- **operationId**: `getCommonDangerDegrees`

#### Parameters

_없음_

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | array<object> | N |  |



### PUT /api/rules/danger-degrees

- **요약**: 공통 위험도 등급 저장
- **설명**: 공통 위험도 등급(D0~D3)을 일괄 저장합니다. 등급별로 없으면 등록, 있으면 수정합니다.
- **operationId**: `upsertCommonDangerDegrees`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| items | array<object> | Y | D0~D3 위험도 등급 설정 목록 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | array<object> | N |  |



### PUT /api/rules/risk-weights

- **요약**: 공통룰 Risk Score·가중치 일괄 수정
- **설명**: 수정 대상 목록의 Risk Score와 가중치만 일괄 수정합니다.
- **operationId**: `updateCommonRuleRiskWeights`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| items | array<object> | Y | Risk Score·가중치 수정 대상 목록 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



## 기본

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/company` | 업체 목록 조회 |
| POST | `/api/company` | 업체 등록 |
| PUT | `/api/company` | 업체 수정 |
| DELETE | `/api/company/{id}` | 업체 삭제 |
| GET | `/api/company/{id}` | 업체 상세 조회 |

### GET /api/company

- **요약**: 업체 목록 조회
- **설명**: 업체 목록을 페이징 조회합니다.
searchKeyword로 업체명, 업체코드, 담당자 검색이 가능합니다.

- **operationId**: `getCompanies`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| page | query | integer int32 | N | 페이지 번호 |
| size | query | integer int32 | N | 페이지 크기 |
| searchKeyword | query | string | N | 검색 키워드 (업체명, 업체코드, 담당자) |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/company

- **요약**: 업체 등록
- **설명**: 업체 정보를 등록합니다. 업체코드·사업자번호는 각각 중복 등록할 수 없습니다. 사업자번호·연락처는 하이픈 없이 숫자만 입력합니다.
- **operationId**: `createCompany`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| name | string | Y | 업체명 |
| code | string | Y | 업체코드 |
| businessNumber | string | Y | 사업자번호 (하이픈 없이 10자리) |
| manager | string | Y | 담당자 |
| phone | string | Y | 연락처 (하이픈 없이 10~11자리) |
| email | string | Y | 이메일 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### PUT /api/company

- **요약**: 업체 수정
- **설명**: 업체 정보를 수정합니다. 사업자번호·연락처는 하이픈 없이 숫자만 입력합니다.
- **operationId**: `updateCompany`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| id | integer int64 | Y | 업체 PK |
| name | string | Y | 업체명 |
| code | string | Y | 업체코드 |
| businessNumber | string | Y | 사업자번호 (하이픈 없이 10자리) |
| manager | string | Y | 담당자 |
| phone | string | Y | 연락처 (하이픈 없이 10~11자리) |
| email | string | Y | 이메일 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### DELETE /api/company/{id}

- **요약**: 업체 삭제
- **설명**: 업체를 삭제합니다.
진행 현황, Rule, 템플릿 등 연관 데이터가 있으면 삭제할 수 없습니다.

- **operationId**: `deleteCompany`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/company/{id}

- **요약**: 업체 상세 조회
- **설명**: 업체 PK로 단일 업체 상세 정보를 조회합니다.
- **operationId**: `getCompanyDetail`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



## 내정보 API

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/my` | 내정보 조회 |
| PUT | `/api/my` | 내정보 수정 |

### GET /api/my

- **요약**: 내정보 조회
- **설명**: 토큰의 로그인 사용자 정보로 DB에서 내 상세 정보 및 메뉴 권한을 조회합니다.
- **operationId**: `getMyInfo`

#### Parameters

_없음_

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### PUT /api/my

- **요약**: 내정보 수정
- **설명**: 토큰의 로그인 사용자 정보로 이름·직책·부서·전화번호·이메일·비밀번호를 수정합니다. 비밀번호는 입력 시에만 변경됩니다.
- **operationId**: `updateMyInfo`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| name | string | Y | 이름 |
| positionId | integer int64 | Y | 직책 ID |
| departmentId | integer int64 | Y | 부서 ID |
| email | string | Y | 이메일 |
| phone | string | N | 전화번호 |
| password | string | N | 변경할 비밀번호 (미입력 시 변경하지 않음) |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



## 대시보드 API

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/dashboard/summary` | 대시보드 요약 통계 조회 |
| GET | `/api/dashboard/works` | 진행중인 업무 목록 조회 |

### GET /api/dashboard/summary

- **요약**: 대시보드 요약 통계 조회
- **설명**: 메인 대시보드 카드용 집계 수치를 조회합니다.
- todayUploadCount: validation_datetime이 오늘인 건수
- reviewNeededCount: status가 WAITING 또는 REQUEST인 건수
- approvalPendingCount: status가 REQUEST인 건수
- approvalCompleteCount: status가 COMPLETE인 건수

- **operationId**: `getSummary`

#### Parameters

_없음_

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/dashboard/works

- **요약**: 진행중인 업무 목록 조회
- **설명**: 메인 대시보드 진행중인 업무 테이블용 목록을 페이징 조회합니다. (기본 page=1, size=20)
- degree: 위험도 등급 (D0~D3)
- status: 승인 상태 (REQUEST, WAITING, COMPLETE, AUTO)
- isEmergency: 긴급 여부
- startDate, endDate: 검증일(validation_datetime) 범위
- billOfLandingNumber: B/L No. 부분 일치 검색
정렬 (단일 컬럼):
- sortBy: degree, status, billOfLandingNumber, reviewNeededCount,
  isEmergency, uploaderName, riskScore, validationDatetime (기본 validationDatetime DESC)
- sortDirection: ASC, DESC

- **operationId**: `getWorks`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| req | query | - | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



## 데일리 리포트 API

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/daily` | 데일리 리포트 목록 조회 |
| POST | `/api/daily/upload` | 데일리 리포트 업로드 |
| POST | `/api/daily/upload/preview` | 데일리 리포트 업로드 미리보기 |

### GET /api/daily

- **요약**: 데일리 리포트 목록 조회
- **설명**: daily_report_data 목록을 페이징 조회합니다. (기본 page=1, size=20)
searchKeyword로 deliveryNo를 검색할 수 있습니다.
sortBy: deliveryNo, lineNo, orderNo, materialNo, description, qty, uom, unitPrice, extendedPrice, coo, hts, trackNumber (기본 id DESC)
sortDirection: ASC, DESC

- **operationId**: `getDailyReports`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| req | query | - | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/daily/upload

- **요약**: 데일리 리포트 업로드
- **설명**: 데일리 리포트 엑셀 파일을 파싱하여 daily_report_data에 저장합니다.
- 1행: 헤더 (Delivery No, Line No, Order No, Material No, Description, Qty, UOM, UNIT_PRICE, EXTENDED_PRICE, COO, HTS, TRACK_NUMBER)
- 2행: 무시
- 3행부터 데이터 저장
- Delivery No + Line No 파일 내 중복 시 마지막 행 기준, DB에 동일 키가 있으면 UPDATE, 없으면 INSERT

- **operationId**: `upload_1`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| file | string binary | N |  |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/daily/upload/preview

- **요약**: 데일리 리포트 업로드 미리보기
- **설명**: 데일리 리포트 엑셀 파일을 분석하여 업로드 결과 요약을 반환합니다.
- 1행: 헤더
- 2행: 무시
- 3행부터 Delivery No + Line No 기준 중복 및 daily_report_data 등록 여부 확인

- **operationId**: `previewUpload`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| file | string binary | N |  |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



## 룰 관리

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/company/{companyId}/rules` | 룰 목록 조회 |
| POST | `/api/company/{companyId}/rules` | 룰 단일 등록 |
| PUT | `/api/company/{companyId}/rules` | 룰 단일 수정 |
| DELETE | `/api/company/{companyId}/rules/{id}` | 룰 단일 삭제 |
| GET | `/api/company/{companyId}/rules/{id}` | 룰 단일 상세 조회 |
| GET | `/api/company/{companyId}/rules/danger-degrees` | 업체 위험도 등급 조회 |
| PUT | `/api/company/{companyId}/rules/danger-degrees` | 업체 위험도 등급 저장 |

### GET /api/company/{companyId}/rules

- **요약**: 룰 목록 조회
- **설명**: 공통룰 + 업체룰 목록을 페이징 조회합니다.
생성일(created_at) 기준 기간 필터, 검색어(검증조건/상세/목적), 정렬을 지원합니다.
공통룰이 먼저 내려갑니다.

- **operationId**: `getRules`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| startDate | query | string date | N | 생성일 시작일 (created_at 기준) |
| endDate | query | string date | N | 생성일 종료일 (created_at 기준) |
| searchKeyword | query | string | N | 검색어 (검증조건, 상세, 목적) |
| page | query | integer int32 | N | 페이지 번호 |
| size | query | integer int32 | N | 페이지 크기 |
| sortBy | query | string | N | 정렬 필드 (id, ruleId, condition, detail, purpose,<br>riskScore, weight, createdAt)<br> |
| sortDirection | query | string | N | 정렬 방향 (ASC, DESC) |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/company/{companyId}/rules

- **요약**: 룰 단일 등록
- **설명**: 업체 전용 룰을 등록합니다. ruleId는 유니크해야 합니다.
- **operationId**: `createRule`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| ruleId | string | Y | Rule ID |
| condition | string | Y | 검증조건 |
| riskScore | number | Y | Risk Score |
| weight | number | Y | 가중치 |
| detail | string | N | 상세 |
| purpose | string | N | 목적 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### PUT /api/company/{companyId}/rules

- **요약**: 룰 단일 수정
- **설명**: 업체 전용 룰을 수정합니다. 공통룰은 수정할 수 없습니다.
- **operationId**: `updateRule`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| id | integer int64 | Y | 룰 PK |
| ruleId | string | Y | Rule ID |
| condition | string | Y | 검증조건 |
| riskScore | number | Y | Risk Score |
| weight | number | Y | 가중치 |
| detail | string | N | 상세 |
| purpose | string | N | 목적 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### DELETE /api/company/{companyId}/rules/{id}

- **요약**: 룰 단일 삭제
- **설명**: 업체 전용 룰을 삭제합니다. 공통룰은 삭제할 수 없습니다.
- **operationId**: `deleteRule`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/company/{companyId}/rules/{id}

- **요약**: 룰 단일 상세 조회
- **설명**: 룰 PK로 단일 상세 정보를 조회합니다.
- **operationId**: `getRuleDetail`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/company/{companyId}/rules/danger-degrees

- **요약**: 업체 위험도 등급 조회
- **설명**: 업체별 위험도 등급(D0~D3)을 조회합니다. 없는 등급은 기본값으로 자동 등록됩니다.
- **operationId**: `getCompanyDangerDegrees`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | array<object> | N |  |



### PUT /api/company/{companyId}/rules/danger-degrees

- **요약**: 업체 위험도 등급 저장
- **설명**: 업체별 위험도 등급(D0~D3)을 일괄 저장합니다. 등급별로 없으면 등록, 있으면 수정합니다.
- **operationId**: `upsertCompanyDangerDegrees`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| items | array<object> | Y | D0~D3 위험도 등급 설정 목록 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | array<object> | N |  |



## 사용자 관리 API

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/member` | 사용자 목록 조회 |
| POST | `/api/member` | 사용자 추가 |
| PUT | `/api/member` | 사용자 세부정보 수정 |
| GET | `/api/member/departments` | 부서 조회 |
| GET | `/api/member/detail` | 사용자 세부정보 조회 |
| GET | `/api/member/export` | 사용자 목록 엑셀 추출 |
| PATCH | `/api/member/password` | 비밀번호 초기화 |
| GET | `/api/member/positions` | 직책 조회 |

### GET /api/member

- **요약**: 사용자 목록 조회
- **설명**: 회원 상태별 사용자 목록을 페이징 조회합니다.
status 미입력 시 전체 조회, searchKeyword로 이름/아이디/부서/이메일 검색이 가능합니다.
positionId로 직책 필터가 가능합니다.
sortBy: id, loginId, name, email, department, position, status (기본 id)
sortDirection: ASC, DESC (기본 DESC)

- **operationId**: `getMembers`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| req | query | - | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/member

- **요약**: 사용자 추가
- **설명**: member, member_info 테이블에 사용자를 등록합니다. 초기 비밀번호는 1234입니다.
- **operationId**: `createMember`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| name | string | Y | 이름 |
| loginId | string | Y | 로그인 아이디 |
| positionId | integer int64 | Y | 직책 ID |
| departmentId | integer int64 | Y | 부서 ID |
| email | string | Y | 이메일 |
| phone | string | N | 전화번호 |
| joinDate | string date | N | 입사일 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### PUT /api/member

- **요약**: 사용자 세부정보 수정
- **설명**: 사용자 상세 정보와 메뉴별 권한을 수정합니다.
- **operationId**: `updateMember`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| id | integer int64 | Y | 회원 PK |
| identifyKey | string | Y | 회원 UUID |
| name | string | Y | 이름 |
| loginId | string | Y | 로그인 아이디 |
| positionId | integer int64 | Y | 직책 ID |
| status | string ("ACTIVE" \| "IDLE" \| "LOCKED") | Y | 회원 상태 (ACTIVE, IDLE, LOCKED) |
| departmentId | integer int64 | Y | 부서 ID |
| email | string | Y | 이메일 |
| phone | string | N | 전화번호 |
| joinDate | string date | N | 입사일 |
| menuPermissions | array<object> | N | 메뉴별 권한 목록 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/member/departments

- **요약**: 부서 조회
- **설명**: 부서 목록을 조회합니다.
- **operationId**: `getDepartments`

#### Parameters

_없음_

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | array<object> | N |  |



### GET /api/member/detail

- **요약**: 사용자 세부정보 조회
- **설명**: 회원 PK와 UUID로 사용자 상세 정보 및 메뉴별 권한을 조회합니다.
- **operationId**: `getMemberDetail`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| req | query | - | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/member/export

- **요약**: 사용자 목록 엑셀 추출
- **설명**: 사용자 목록 조회와 동일한 필터(status, searchKeyword, positionId, sortBy, sortDirection)로 전체 데이터를 엑셀 파일로 다운로드합니다.
page, size는 사용하지 않습니다.

- **operationId**: `exportMembers`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| req | query | - | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| (root) | string byte | N |  |



### PATCH /api/member/password

- **요약**: 비밀번호 초기화
- **설명**: 회원 PK와 UUID로 해당 사용자 비밀번호를 1234로 초기화합니다.
- **operationId**: `resetMemberPassword`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| id | integer int64 | Y | 회원 PK |
| identifyKey | string | Y | 회원 UUID |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/member/positions

- **요약**: 직책 조회
- **설명**: 직책 목록을 조회합니다.
- **operationId**: `getPositions`

#### Parameters

_없음_

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | array<object> | N |  |



## 승인 처리 API

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/approval/documents` | 승인 문서 목록 조회 |
| GET | `/api/approval/documents/{id}` | 승인 문서 상세 조회 |
| POST | `/api/approval/documents/{id}/approve` | 승인 처리 |
| GET | `/api/approval/documents/{id}/members` | 결재 대상자 목록 조회 |
| POST | `/api/approval/documents/{id}/request` | 승인 요청 |

### GET /api/approval/documents

- **요약**: 승인 문서 목록 조회
- **설명**: 승인 처리 대상 문서를 페이징 조회합니다. (기본 page=1, size=10, id DESC)
- 대상 상태: WAITING(대기), REQUEST(승인 요청), COMPLETE(승인 완료) — AUTO 제외
- startDate, endDate: 요청일(request_date) 범위 (request_date가 null인 문서도 항상 포함)
- degree: 위험도 등급 (D0, D1, D2, D3). 미입력 시 전체
- status: WAITING, REQUEST, COMPLETE. 미입력 시 전체
- searchKeyword: B/L No. 검색
- sortBy: id, isEmergency, billOfLandingNumber, degree, totalRuleCount,
  outOfRangeRuleCount, requestDate, status

- **operationId**: `getApprovalDocuments`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| size | query | integer int32 | N | 페이지 크기 |
| startDate | query | string date | N | 요청일 시작일 (request_date 기준) |
| endDate | query | string date | N | 요청일 종료일 (request_date 기준) |
| degree | query | string | N | 위험도 등급 (D0, D1, D2, D3). 미입력 시 전체 조회 |
| status | query | string | N | 상태 (WAITING: 대기, REQUEST: 승인 요청, COMPLETE: 승인 완료). 미입력 시 전체 조회 |
| searchKeyword | query | string | N | 검색어 (B/L No.) |
| page | query | integer int32 | N | 페이지 번호 |
| sortBy | query | string | N | 정렬 필드 (API별 허용 값은 각 목록 API 문서 참고) |
| sortDirection | query | string | N | 정렬 방향 (ASC, DESC) |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/approval/documents/{id}

- **요약**: 승인 문서 상세 조회
- **설명**: 승인 문서 상세 정보를 조회합니다.
- 등급, B/L No., 요청일자, 업로드 담당자 이름, 결재자 정보, 전체/이탈 Rule 건수
- 이탈 Rule 목록 (룰 상세 + 판정 사유)
- viewerType: APPROVER(결재자), UPLOADER(업로드 담당자), NONE(해당 없음)

- **operationId**: `getApprovalDocumentDetail`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/approval/documents/{id}/approve

- **요약**: 승인 처리
- **설명**: 지정된 결재자가 문서를 승인 완료 처리합니다.
- approver_id와 로그인 회원이 일치해야 함
- 상태가 REQUEST(승인 요청)인 문서만 승인 가능
- 승인 후 상태는 COMPLETE(승인 완료)

- **operationId**: `approveDocument`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/approval/documents/{id}/members

- **요약**: 결재 대상자 목록 조회
- **설명**: 승인 요청 시 지정할 결재자 후보 전체 목록을 조회합니다. (이름 오름차순)
- 활성(ACTIVE) 회원 전체 조회
- 로그인 사용자(본인) 및 해당 문서 업로드 담당자는 제외

- **operationId**: `getApproverCandidates`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | array<object> | N |  |



### POST /api/approval/documents/{id}/request

- **요약**: 승인 요청
- **설명**: 업로드 담당자가 승인을 요청합니다.
- 업로드 담당자(uploader_id) 본인만 요청 가능
- 상태가 WAITING(대기)인 문서만 요청 가능
- 이탈(OUT_OF_RANGE) Rule별 reason 선택 입력 (미입력 가능)
- approverMemberId: 결재자 1명 지정 (본인 제외)
- isEmergency: true 시 결재자에게 긴급 메일 발송

- **operationId**: `requestApproval`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| id | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| approverMemberId | integer int64 | Y | 결재자 member PK (본인 제외) |
| isEmergency | boolean | N | 긴급 여부. true이면 결재자에게 긴급 메일 발송 |
| outOfRangeRuleReasons | array<object> | N | 이탈(OUT_OF_RANGE) Rule별 사유 목록 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



## 업무 진행 현황 API

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/progress` | 업무 진행 현황 목록 조회 |
| GET | `/api/progress/{id}/detail` | 업무 진행 현황 상세 조회 |

### GET /api/progress

- **요약**: 업무 진행 현황 목록 조회
- **설명**: progress_status 목록을 페이징 조회합니다. (기본 page=1, size=10)
- startDate, endDate: 검증일(validation_datetime) 범위
- degree: 위험도 등급 (D0, D1, D2, D3)
- status: 상태 (REQUEST, WAITING, COMPLETE, AUTO) — 목록·totalCount에만 적용
- searchKeyword: Invoice No., 수입자명(progress_status.company_name) 검색
- statistics: 통계 카드 (status 필터 제외, 나머지 검색 조건 적용)
- contents[].ruleDecisions: 각 progress_status의 Rule별 판정 결과 (판정 시점 스냅샷)
정렬 (단일 컬럼):
- sortBy: id(No.), invoiceNo(Invoice No.), billOfLandingNumber(B/L No.),
  companyName(수입자), degree(등급), status(상태), validationDatetime(검증일)
  (riskScore 정렬은 DB 컬럼 기준, 응답 필드는 미포함)
- sortDirection: ASC, DESC (미입력 시 id DESC)
- 다른 컬럼 지정 시 이전 정렬은 무시되고 해당 컬럼만 적용

- **operationId**: `getWorkProgresses`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| req | query | - | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/progress/{id}/detail

- **요약**: 업무 진행 현황 상세 조회
- **설명**: progress_status ID 기준 상세 화면 데이터를 한 번에 조회합니다.
- info: 관리 번호(Invoice No.), B/L No., 수입자, 검증일, 등급
- ruleDecisions: Rule별 판정 결과 목록
- originDataComparisons: INV↔DR, B/L↔P/L, INV 내부, Part 검증 비교 결과
- 테이블 정렬은 클라이언트에서 처리

- **operationId**: `getDetail`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



## 업체 지시사항

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/specials/company-instructions` | 업체 지시사항 목록 조회 |
| POST | `/api/specials/company-instructions` | 업체 지시사항 등록 |
| PUT | `/api/specials/company-instructions` | 업체 지시사항 수정 |
| DELETE | `/api/specials/company-instructions/{id}` | 업체 지시사항 삭제 |

### GET /api/specials/company-instructions

- **요약**: 업체 지시사항 목록 조회
- **설명**: 업체 지시사항 목록을 페이징 조회합니다.
- 작성일(created_at) 기준 기간 필터
- 검색어: 내용, 지시사항 ID, 작성자명
- sortBy: id, instructionId, title, author, createdAt (기본 createdAt DESC)

- **operationId**: `getCompanyInstructions`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| startDate | query | string date | N | 작성일 시작일 (created_at 기준) |
| endDate | query | string date | N | 작성일 종료일 (created_at 기준) |
| searchKeyword | query | string | N | 검색어 (내용, 지시사항 ID, 작성자) |
| page | query | integer int32 | N | 페이지 번호 |
| size | query | integer int32 | N | 페이지 크기 |
| sortBy | query | string | N | 정렬 필드 (id, instructionId, title, author, createdAt)<br> |
| sortDirection | query | string | N | 정렬 방향 (ASC, DESC) |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/specials/company-instructions

- **요약**: 업체 지시사항 등록
- **설명**: 업체 지시사항을 등록합니다. 지시사항 ID는 중복 등록할 수 없습니다.
- **operationId**: `createCompanyInstruction`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| instructionId | string | Y | 지시사항 ID |
| title | string | Y | 제목 |
| content | string | Y | 내용 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### PUT /api/specials/company-instructions

- **요약**: 업체 지시사항 수정
- **설명**: 작성자 본인 또는 관리자만 수정할 수 있습니다.
- **operationId**: `updateCompanyInstruction`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| id | integer int64 | Y | 지시사항 PK |
| instructionId | string | Y | 지시사항 ID |
| title | string | Y | 제목 |
| content | string | Y | 내용 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### DELETE /api/specials/company-instructions/{id}

- **요약**: 업체 지시사항 삭제
- **설명**: 작성자 본인 또는 관리자만 삭제할 수 있습니다.
- **operationId**: `deleteCompanyInstruction`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



## 요청사항(지시사항) 관리

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/company/{companyId}/instructions` | 지시사항 목록 조회 |
| POST | `/api/company/{companyId}/instructions` | 지시사항 등록 |
| PUT | `/api/company/{companyId}/instructions` | 지시사항 수정 |
| DELETE | `/api/company/{companyId}/instructions/{id}` | 지시사항 삭제 |
| GET | `/api/company/{companyId}/instructions/{id}` | 지시사항 상세 조회 |

### GET /api/company/{companyId}/instructions

- **요약**: 지시사항 목록 조회
- **설명**: 업체별 지시사항 목록을 페이징 조회합니다.
작성일(created_at) 기준 기간 필터, 검색어로 제목·내용·지시사항 ID·작성자 검색이 가능합니다.

- **operationId**: `getInstructions`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| startDate | query | string date | N | 작성일 시작일 (created_at 기준) |
| endDate | query | string date | N | 작성일 종료일 (created_at 기준) |
| searchKeyword | query | string | N | 검색어 (제목, 내용, 지시사항 ID, 작성자명) |
| page | query | integer int32 | N | 페이지 번호 |
| size | query | integer int32 | N | 페이지 크기 |
| sortBy | query | string | N | 정렬 필드 (id, instructionId, title, author, createdAt)<br> |
| sortDirection | query | string | N | 정렬 방향 (ASC, DESC) |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/company/{companyId}/instructions

- **요약**: 지시사항 등록
- **설명**: 지시사항을 등록합니다. 동일 업체 내 지시사항 ID는 중복 등록할 수 없습니다.
- **operationId**: `createInstruction`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| instructionId | string | Y | 지시사항 ID |
| title | string | Y | 제목 |
| author | string | Y | 작성자 |
| content | string | N | 내용 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### PUT /api/company/{companyId}/instructions

- **요약**: 지시사항 수정
- **설명**: 지시사항 정보를 수정합니다.
- **operationId**: `updateInstruction`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| id | integer int64 | Y | 지시사항 PK |
| instructionId | string | Y | 지시사항 ID |
| title | string | Y | 제목 |
| author | string | Y | 작성자 |
| content | string | N | 내용 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### DELETE /api/company/{companyId}/instructions/{id}

- **요약**: 지시사항 삭제
- **설명**: 지시사항을 삭제합니다.
- **operationId**: `deleteInstruction`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/company/{companyId}/instructions/{id}

- **요약**: 지시사항 상세 조회
- **설명**: 지시사항 PK로 단일 상세 정보를 조회합니다.
- **operationId**: `getInstructionDetail`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



## 인증/인가 API

| Method | Path | Summary |
| --- | --- | --- |
| POST | `/api/auth/login` | 로그인 API |
| POST | `/api/auth/password-reset/confirm` | 비밀번호 재설정 — 새 비밀번호 저장 |
| POST | `/api/auth/password-reset/send-code` | 비밀번호 재설정 — 인증번호 발송 |
| POST | `/api/auth/password-reset/verify-code` | 비밀번호 재설정 — 인증번호 확인 |

### POST /api/auth/login

- **요약**: 로그인 API
- **operationId**: `login`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| loginId | string | Y | 아이디 |
| password | string | Y | 패스워드 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/auth/password-reset/confirm

- **요약**: 비밀번호 재설정 — 새 비밀번호 저장
- **operationId**: `confirmPasswordReset`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| loginId | string | Y | 로그인 아이디 |
| code | string | Y | 6자리 인증번호 |
| newPassword | string | Y | 새 비밀번호 |
| confirmPassword | string | Y | 비밀번호 확인 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/auth/password-reset/send-code

- **요약**: 비밀번호 재설정 — 인증번호 발송
- **operationId**: `sendPasswordResetCode`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| loginId | string | Y | 로그인 아이디 |
| email | string | Y | 등록 이메일 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/auth/password-reset/verify-code

- **요약**: 비밀번호 재설정 — 인증번호 확인
- **operationId**: `verifyPasswordResetCode`

#### Parameters

_없음_

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| loginId | string | Y | 로그인 아이디 |
| code | string | Y | 6자리 인증번호 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



## 전체 판단로그

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/specials/decision-logs` | 판단로그 목록 조회 |
| GET | `/api/specials/decision-logs/{id}` | 판단로그 상세 조회 |

### GET /api/specials/decision-logs

- **요약**: 판단로그 목록 조회
- **설명**: 전체 업체 판단로그 목록을 페이징 조회합니다.
- 작성일(created_at) 기준 기간 필터
- 검색어: 내용, 관련 INV, 작성자명
- sortBy: id, logId, content, inv, author, createdAt (기본 createdAt DESC)

- **operationId**: `getDecisionLogs_1`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| startDate | query | string date | N | 작성일 시작일 (created_at 기준) |
| endDate | query | string date | N | 작성일 종료일 (created_at 기준) |
| searchKeyword | query | string | N | 검색어 (내용, 관련 INV, 작성자명) |
| page | query | integer int32 | N | 페이지 번호 |
| size | query | integer int32 | N | 페이지 크기 |
| sortBy | query | string | N | 정렬 필드 (id, logId, content, inv, author, createdAt)<br> |
| sortDirection | query | string | N | 정렬 방향 (ASC, DESC) |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/specials/decision-logs/{id}

- **요약**: 판단로그 상세 조회
- **설명**: 판단로그 PK로 단일 상세 정보를 조회합니다.
- **operationId**: `getDecisionLogDetail`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



## 템플릿 관리

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/company/{companyId}/templates` | 템플릿 목록 조회 |
| POST | `/api/company/{companyId}/templates` | 템플릿 기본정보 등록 |
| PUT | `/api/company/{companyId}/templates` | 템플릿 기본정보 수정 |
| DELETE | `/api/company/{companyId}/templates/{id}` | 템플릿 삭제 |
| GET | `/api/company/{companyId}/templates/{id}` | 템플릿 상세 조회 |
| GET | `/api/company/{companyId}/templates/{templateId}/ocr-column-names` | 템플릿별 OCR 컬럼명 허용 목록 조회 |
| POST | `/api/company/{companyId}/templates/ocr-columns` | OCR 컬럼 단일 추가 |
| PUT | `/api/company/{companyId}/templates/ocr-columns` | OCR 컬럼 단일 수정 |
| DELETE | `/api/company/{companyId}/templates/ocr-columns/{ocrColumnId}` | OCR 컬럼 단일 삭제 |
| PUT | `/api/company/{companyId}/templates/ocr-columns/reorder` | OCR 컬럼 순서 변경 |
| GET | `/api/templates/ocr-column-names/by-document-type` | 문서유형별 OCR 컬럼명 목록 조회 |
| GET | `/api/templates/type-counts` | 문서유형별 템플릿 총 개수 조회 |

### GET /api/company/{companyId}/templates

- **요약**: 템플릿 목록 조회
- **설명**: 업체별 템플릿 목록을 페이징 조회합니다.
OCR 컬럼 수, 템플릿명, 문서유형을 반환합니다.

- **operationId**: `getTemplates`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| page | query | integer int32 | N | 페이지 번호 |
| size | query | integer int32 | N | 페이지 크기 |
| sortBy | query | string | N | 정렬 필드 (id, name: 표시명, type: 데이터 유형, description: 비고) |
| sortDirection | query | string | N | 정렬 방향 (ASC, DESC) |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/company/{companyId}/templates

- **요약**: 템플릿 기본정보 등록
- **설명**: 템플릿 기본정보를 등록합니다.
- **operationId**: `createTemplate`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| name | string | Y | 템플릿명 |
| type | string ("B/L" \| "INV" \| "P/L") | Y | 문서유형 (B/L, INV, P/L) |
| description | string | Y | 설명 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### PUT /api/company/{companyId}/templates

- **요약**: 템플릿 기본정보 수정
- **설명**: 템플릿 기본정보를 수정합니다.
- **operationId**: `updateTemplate`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| id | integer int64 | Y | 템플릿 PK |
| name | string | Y | 템플릿명 |
| type | string ("B/L" \| "INV" \| "P/L") | Y | 문서유형 (B/L, INV, P/L) |
| description | string | Y | 설명 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### DELETE /api/company/{companyId}/templates/{id}

- **요약**: 템플릿 삭제
- **설명**: 템플릿과 하위 OCR 컬럼을 함께 삭제합니다.
- **operationId**: `deleteTemplate`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/company/{companyId}/templates/{id}

- **요약**: 템플릿 상세 조회
- **설명**: 템플릿 PK로 기본정보와 OCR 컬럼 목록을 조회합니다.
- **operationId**: `getTemplateDetail`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/company/{companyId}/templates/{templateId}/ocr-column-names

- **요약**: 템플릿별 OCR 컬럼명 허용 목록 조회
- **설명**: 템플릿 PK로 문서유형을 확인한 뒤, 사용 가능한 OCR 결과 테이블 컬럼명 목록을 반환합니다.

- **operationId**: `getAllowedOcrColumnNames`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| templateId | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | array<string> | N |  |



### POST /api/company/{companyId}/templates/ocr-columns

- **요약**: OCR 컬럼 단일 추가
- **설명**: 템플릿에 OCR 추출 컬럼을 추가합니다.
columnName은 문서유형별 OCR 결과 테이블 컬럼명(snake_case)만 허용됩니다.

- **operationId**: `createOcrColumn`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| templateId | integer int64 | Y | 템플릿 PK |
| name | string | Y | 표시명 |
| columnName | string | Y | OCR 결과 테이블 컬럼명 (snake_case) |
| type | string ("TEXT" \| "DATE" \| "CODE" \| "PRICE") | Y | 데이터 유형 (TEXT, DATE, CODE, PRICE) |
| notes | string | N | 비고 |
| order | integer int32 | N | 표시 순서 (미입력 시 맨 뒤에 추가) |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### PUT /api/company/{companyId}/templates/ocr-columns

- **요약**: OCR 컬럼 단일 수정
- **설명**: OCR 추출 컬럼 정보를 수정합니다.
- **operationId**: `updateOcrColumn`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| id | integer int64 | Y | OCR 컬럼 PK |
| name | string | Y | 표시명 |
| columnName | string | Y | OCR 결과 테이블 컬럼명 (snake_case) |
| type | string ("TEXT" \| "DATE" \| "CODE" \| "PRICE") | Y | 데이터 유형 (TEXT, DATE, CODE, PRICE) |
| notes | string | N | 비고 |
| order | integer int32 | N | 표시 순서 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### DELETE /api/company/{companyId}/templates/ocr-columns/{ocrColumnId}

- **요약**: OCR 컬럼 단일 삭제
- **설명**: OCR 추출 컬럼을 삭제합니다.
- **operationId**: `deleteOcrColumn`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| ocrColumnId | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### PUT /api/company/{companyId}/templates/ocr-columns/reorder

- **요약**: OCR 컬럼 순서 변경
- **설명**: 드래그 앤 드롭으로 변경된 컬럼 순서를 저장합니다.
ocrColumnIds 배열에 화면에 보이는 순서대로 컬럼 PK를 모두 넣어 요청합니다.
(첫 번째 = order 1, 두 번째 = order 2 ...)

- **operationId**: `reorderOcrColumns`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| templateId | integer int64 | Y | 템플릿 PK |
| ocrColumnIds | array<integer int64> | Y | 변경된 순서대로 정렬된 OCR 컬럼 PK 목록 (배열 인덱스 0 = order 1) |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | array<object> | N |  |



### GET /api/templates/ocr-column-names/by-document-type

- **요약**: 문서유형별 OCR 컬럼명 목록 조회
- **설명**: 템플릿 문서유형(B/L, P/L, INV)별 사용 가능한 OCR 결과 테이블 컬럼명을 조회합니다.
- type 미입력: B/L, INV, P/L 전체 목록
- type 입력: 해당 유형만 조회 (예: B/L, INV, P/L 또는 BL, INV, PL)

- **operationId**: `getOcrColumnNamesByDocumentType`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| type | query | string | N |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | array<object> | N |  |



### GET /api/templates/type-counts

- **요약**: 문서유형별 템플릿 총 개수 조회
- **설명**: 전체 업체 기준 B/L, INVOICE, P/L 템플릿 개수를 조회합니다.
선적서류 업로드 탭 건수 표시에 사용합니다.

- **operationId**: `getTemplateTypeCounts`

#### Parameters

_없음_

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



## 특이사항(판단로그) 관리

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/company/{companyId}/decision-logs` | 판단로그 목록 조회 |
| POST | `/api/company/{companyId}/decision-logs` | 판단로그 등록 |
| PUT | `/api/company/{companyId}/decision-logs` | 판단로그 수정 |
| DELETE | `/api/company/{companyId}/decision-logs/{id}` | 판단로그 삭제 |
| GET | `/api/company/{companyId}/decision-logs/{id}` | 판단로그 상세 조회 |

### GET /api/company/{companyId}/decision-logs

- **요약**: 판단로그 목록 조회
- **설명**: 업체별 판단로그 목록을 페이징 조회합니다.
작성일(created_at) 기준 기간 필터, 검색어로 내용·관련 INV·작성자 검색이 가능합니다.

- **operationId**: `getDecisionLogs`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| startDate | query | string date | N | 작성일 시작일 (created_at 기준) |
| endDate | query | string date | N | 작성일 종료일 (created_at 기준) |
| searchKeyword | query | string | N | 검색어 (내용, 관련 INV, 작성자명) |
| page | query | integer int32 | N | 페이지 번호 |
| size | query | integer int32 | N | 페이지 크기 |
| sortBy | query | string | N | 정렬 필드 (id, logId: 판단로그 ID, content: 내용, inv: 관련 INV,<br>author: 작성자, createdAt: 작성일자)<br> |
| sortDirection | query | string | N | 정렬 방향 (ASC, DESC) |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/company/{companyId}/decision-logs

- **요약**: 판단로그 등록
- **설명**: 판단로그를 등록합니다. 동일 업체 내 판단로그 ID는 중복 등록할 수 없습니다.
- **operationId**: `createDecisionLog`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| logId | string | Y | 판단로그 ID |
| inv | string | Y | 관련 INV |
| author | string | Y | 작성자 |
| content | string | N | 내용 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### PUT /api/company/{companyId}/decision-logs

- **요약**: 판단로그 수정
- **설명**: 판단로그 정보를 수정합니다.
- **operationId**: `updateDecisionLog`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| id | integer int64 | Y | 판단로그 PK |
| logId | string | Y | 판단로그 ID |
| inv | string | Y | 관련 INV |
| author | string | Y | 작성자 |
| content | string | N | 내용 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### DELETE /api/company/{companyId}/decision-logs/{id}

- **요약**: 판단로그 삭제
- **설명**: 판단로그를 삭제합니다.
- **operationId**: `deleteDecisionLog`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/company/{companyId}/decision-logs/{id}

- **요약**: 판단로그 상세 조회
- **설명**: 판단로그 PK로 단일 상세 정보를 조회합니다.
- **operationId**: `getDecisionLogDetail_1`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



## 파트마스터 관리

| Method | Path | Summary |
| --- | --- | --- |
| GET | `/api/company/{companyId}/part-masters` | 파트마스터 목록 조회 |
| POST | `/api/company/{companyId}/part-masters` | 파트마스터 등록 |
| PUT | `/api/company/{companyId}/part-masters` | 파트마스터 수정 |
| DELETE | `/api/company/{companyId}/part-masters/{id}` | 파트마스터 삭제 |
| GET | `/api/company/{companyId}/part-masters/{id}` | 파트마스터 상세 조회 |
| POST | `/api/company/{companyId}/part-masters/upload` | 파트마스터 엑셀 일괄 업로드 |
| GET | `/api/company/part-masters/upload/template` | 파트마스터 엑셀 업로드 양식 다운로드 |

### GET /api/company/{companyId}/part-masters

- **요약**: 파트마스터 목록 조회
- **설명**: 업체별 파트마스터 목록을 페이징 조회합니다.
status로 활성(ACTIVE)·비활성(INACTIVE) 필터, searchKeyword로 품번·품명·HS·비고 검색이 가능합니다.

- **operationId**: `getPartMasters`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| status | query | string | N | 상태 필터 (ACTIVE: 활성, INACTIVE: 비활성). 미입력 시 전체 |
| searchKeyword | query | string | N | 검색어 (품번, 품명, HS, 비고) |
| page | query | integer int32 | N | 페이지 번호 |
| size | query | integer int32 | N | 페이지 크기 |
| sortBy | query | string | N | 정렬 필드 (id, materialNumber: 품번, materialName: 품명, hs: HS,<br>updatedAt: 업데이트일자, status: 상태, notes: 비고)<br> |
| sortDirection | query | string | N | 정렬 방향 (ASC, DESC) |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/company/{companyId}/part-masters

- **요약**: 파트마스터 등록
- **설명**: 파트마스터를 등록합니다. 동일 업체 내 품번은 중복 등록할 수 없습니다.
- **operationId**: `createPartMaster`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| materialNumber | string | Y | 품번 |
| materialName | string | Y | 품명 |
| hs | string | Y | HS |
| status | string ("INACTIVE" \| "ACTIVE") | Y | 상태 (ACTIVE: 활성, INACTIVE: 비활성) |
| notes | string | N | 비고 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### PUT /api/company/{companyId}/part-masters

- **요약**: 파트마스터 수정
- **설명**: 파트마스터 정보를 수정합니다. 동일 업체 내 품번은 중복 등록할 수 없습니다.
- **operationId**: `updatePartMaster`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| id | integer int64 | Y | 파트마스터 PK |
| materialNumber | string | Y | 품번 |
| materialName | string | Y | 품명 |
| hs | string | Y | HS |
| status | string ("INACTIVE" \| "ACTIVE") | Y | 상태 (ACTIVE: 활성, INACTIVE: 비활성) |
| notes | string | N | 비고 |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### DELETE /api/company/{companyId}/part-masters/{id}

- **요약**: 파트마스터 삭제
- **설명**: 파트마스터를 삭제합니다.
- **operationId**: `deletePartMaster`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/company/{companyId}/part-masters/{id}

- **요약**: 파트마스터 상세 조회
- **설명**: 파트마스터 PK로 단일 상세 정보를 조회합니다.
- **operationId**: `getPartMasterDetail`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |
| id | path | integer int64 | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/company/{companyId}/part-masters/upload

- **요약**: 파트마스터 엑셀 일괄 업로드
- **설명**: 엑셀 파일로 파트마스터를 일괄 등록합니다.
검증 오류(필수값, 품번 중복 등)가 있으면 저장하지 않고 errors 목록으로 반환합니다.

- **operationId**: `uploadPartMasters`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | path | integer int64 | Y |  |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| file | string binary | N |  |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/company/part-masters/upload/template

- **요약**: 파트마스터 엑셀 업로드 양식 다운로드
- **설명**: 엑셀 일괄 등록 양식을 다운로드합니다. 상태 컬럼은 활성/비활성 중 선택합니다.
- **operationId**: `downloadUploadTemplate`

#### Parameters

_없음_

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| (root) | string byte | N |  |



## OCR API

| Method | Path | Summary |
| --- | --- | --- |
| POST | `/api/ocr` | 선적 서류 OCR 추출 |
| GET | `/api/ocr/companies` | 선적서류 OCR — 업체 목록 조회 |
| GET | `/api/ocr/templates` | 선적서류 OCR — 템플릿 목록 조회 |
| POST | `/api/ocr/upload` | 선적 서류 파일 업로드 |
| GET | `/api/ocr/uploads` | 선적 서류 업로드 목록 조회 |
| GET | `/api/ocr/uploads/detail` | 선적 서류 상세 조회 |

### POST /api/ocr

- **요약**: 선적 서류 OCR 추출
- **설명**: PDF, JPG, PNG 파일을 업로드하여 GPT OCR 추출 후 JSON으로 반환합니다.
- files: 복수 파일 업로드
- blTemplateId: B/L OCR 템플릿 PK (선택)
- invTemplateId: Invoice OCR 템플릿 PK (선택, _INV·_IP 파일에 적용)
- plTemplateId: Packing List OCR 템플릿 PK (선택, _PL·_IP 파일에 적용)
- 템플릿 미입력 시 해당 문서유형 표준 필드 자동 추출
- 템플릿 입력 시 ocr_column 힌트 + 표준 필드 전체 추출, 템플릿 미정의 필드는 자동 감지
- 파일명 접미사로 문서 유형 판별: _BL (B/L), _INV (Invoice), _IP (Invoice+P/L 합본), _PL (Packing List)
- _IP: 모든 페이지가 Invoice만일 수 있음, 페이지마다 invoiceNo·라인 정보가 다를 수 있음
- Invoice: invoiceNo별 그룹, invoiceTotal·exporter·consignee + lines(materialNo·quantity·uom·coo·unitPrice·hsCode)
- _IP에서 P/L(pieces)는 없을 수 있음 (있을 때만 packingListOcr 반환)
- 템플릿 입력 시 템플릿 문서유형과 파일 유형 일치 필요
  (invTemplateId → INV 템플릿, plTemplateId → P/L 템플릿, _IP는 inv+pl 동시 적용 가능)
- PDF 다중 페이지는 전체 페이지를 이미지로 변환 후 OCR
- OCR 결과는 응답으로만 반환 (DB 저장 없음)

- **operationId**: `ocr`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| blTemplateId | query | integer int64 | N | B/L OCR 템플릿 PK (선택) |
| invTemplateId | query | integer int64 | N | Invoice OCR 템플릿 PK (선택, _INV·_IP 파일) |
| plTemplateId | query | integer int64 | N | Packing List OCR 템플릿 PK (선택, _PL·_IP 파일) |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| files | array<string binary> | N |  |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/ocr/companies

- **요약**: 선적서류 OCR — 업체 목록 조회
- **설명**: 선적서류 업로드 화면 셀렉트용 업체 목록입니다.
업체관리(role 2) 권한 없이 로그인 사용자(role 1)가 조회할 수 있습니다.

- **operationId**: `getCompaniesForOcr`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| page | query | integer int32 | N | 페이지 번호 |
| size | query | integer int32 | N | 페이지 크기 |
| searchKeyword | query | string | N | 검색 키워드 (업체명, 업체코드, 담당자) |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/ocr/templates

- **요약**: 선적서류 OCR — 템플릿 목록 조회
- **설명**: 업체별 템플릿 목록과 OCR 컬럼(표시명·columnName)을 반환합니다.
업체관리(role 2) 권한 없이 로그인 사용자(role 1)가 조회할 수 있습니다.

- **operationId**: `getTemplatesForOcr`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | query | integer int64 | Y |  |
| page | query | integer int32 | N | 페이지 번호 |
| size | query | integer int32 | N | 페이지 크기 |
| sortBy | query | string | N | 정렬 필드 (id, name: 표시명, type: 데이터 유형, description: 비고) |
| sortDirection | query | string | N | 정렬 방향 (ASC, DESC) |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### POST /api/ocr/upload

- **요약**: 선적 서류 파일 업로드
- **설명**: blFile·invFile·ipFile·plFile 중 최소 1개 업로드합니다.
- blFile: B/L 파일 (_BL 접미사) 선택
- invFile: Invoice 단독 파일 (_INV 접미사) 선택
- ipFile: Invoice+P/L 합본 파일 (_IP 접미사) 선택 (invFile로 _IP 전송도 호환)
- plFile: P/L 파일 (_PL 접미사) 선택
- ocrResults: 업로드한 파일에 해당하는 OCR 결과 필수 (Content-Type: application/json 권장)
- ipFile 업로드 시 ocrResults.invoice 필수, ocrResults.packingList는 선택 (P/L 정보 있을 때만)
- companyId: 업체 PK (선택, null이면 공통 룰만 판정)
- ocrResults 내 invoice는 라인 배열(1건 이상), 각 라인 invoiceNo 필수
- invoice 헤더: invoiceTotal, exporter, consignee (invoiceNo별 1회)
- 업로드 후 invoice_no 기준 데이터 묶음 → 룰 AI 판정 → progress_status·rule_decision_result 저장

- **operationId**: `upload`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| companyId | query | integer int64 | N | 업체 PK (선택, 미입력 시 공통 룰만 판정) |

#### Request Body

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| blFile | string binary | N |  |
| invFile | string binary | N |  |
| ipFile | string binary | N |  |
| plFile | string binary | N |  |
| ocrResults | object | N |  |


#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/ocr/uploads

- **요약**: 선적 서류 업로드 목록 조회
- **설명**: shipping_documents 기준 업로드 목록을 페이징 조회합니다. (기본 page=1, size=20)
- documentType: 문서 종류 필터 (BL, INV, IP, PL)
- sortBy: id, uploadedAt, documentType, fileName, invoiceNo, blNo (기본 uploadedAt DESC)
- sortDirection: ASC, DESC
- invoiceNo, blNo: OCR 미등록 시 null

- **operationId**: `getUploads`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| req | query | - | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



### GET /api/ocr/uploads/detail

- **요약**: 선적 서류 상세 조회
- **설명**: invoiceNo와 문서 종류로 shipping_documents 및 OCR 추출 데이터를 조회합니다.
- invoiceNo: Invoice No (필수)
- documentType: BL, INV, IP, PL (필수)
- 동일 invoiceNo·문서종류가 여러 건이면 최신 업로드 1건 반환
- documentType에 맞는 OCR 결과만 반환 (billOfLandingOcr / invoiceOcr[] / packingListOcr)

- **operationId**: `getUploadDetail`

#### Parameters

| 이름 | 위치 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- | --- |
| req | query | - | Y |  |

#### Response (200)

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| code | string | N |  |
| message | string | N |  |
| result | object | N |  |



