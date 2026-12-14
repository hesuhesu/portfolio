# 씨티엘 에러 코드 정의서

> 생성 시각: 2026-07-01T02:41:53.727Z
> 원본: `straumann_backend/src/main/java/com/straumann/common/exception/enums/ExceptionEnum.java`

- **에러 코드 수**: 43
- **카테고리 수**: 8

## 목차

- [DATABASE / QUERY ERRORS](#DATABASE---QUERY-ERRORS)
- [AUTH / LOGIN ERRORS](#AUTH---LOGIN-ERRORS)
- [VALIDATION ERRORS](#VALIDATION-ERRORS)
- [BUSINESS LOGIC ERRORS](#BUSINESS-LOGIC-ERRORS)
- [FILE / STORAGE ERRORS](#FILE---STORAGE-ERRORS)
- [NETWORK / EXTERNAL API ERRORS](#NETWORK---EXTERNAL-API-ERRORS)
- [SYSTEM / SERVER ERRORS](#SYSTEM---SERVER-ERRORS)
- [EMAIL](#EMAIL)

---

## DATABASE / QUERY ERRORS

| 코드 | Enum | 메시지 |
| --- | --- | --- |
| E000001 | `DATABASE_ERROR` | DB 삽입/조회/수정/삭제 과정에서 오류가 발생했습니다. |
| E000002 | `DUPLICATE_KEY` | 중복된 키 값으로 인해 저장에 실패했습니다. |
| E000003 | `DATA_NOT_FOUND` | 요청한 데이터를 찾을 수 없습니다. |
| E000004 | `DATA_INTEGRITY_VIOLATION` | 무결성 제약조건에 의해 작업이 거부되었습니다. |
| E000005 | `QUERY_TIME_OUT` | DB 쿼리 실행 시간이 초과되었습니다. |
| E000006 | `TRANSACTION_ROLLBACK` | 트랜잭션 롤백이 발생했습니다. |
| E000007 | `LOCK_WAIT_TIMEOUT` | DB Lock으로 인해 대기 시간 초과가 발생했습니다. |

## AUTH / LOGIN ERRORS

| 코드 | Enum | 메시지 |
| --- | --- | --- |
| E100001 | `AUTHENTICATION_FAILED` | 로그인 인증에 실패했습니다. |
| E100002 | `INVALID_TOKEN` | 유효하지 않은 토큰입니다. |
| E100003 | `TOKEN_EXPIRED` | 토큰이 만료되었습니다. |
| E100004 | `ACCESS_DENIED` | 권한이 없습니다. |
| E100005 | `SESSION_EXPIRED` | 세션이 만료되었습니다. |
| E100006 | `AUTH_FAIL` | 인증에 실패하였습니다. [비밀번호 또는 인증번호가 틀렸거나 인증시각이 지났습니다.] |

## VALIDATION ERRORS

| 코드 | Enum | 메시지 |
| --- | --- | --- |
| E200001 | `INVALID_PARAMETER` | 잘못된 요청 파라미터입니다. |
| E200002 | `MISSING_REQUIRED_FIELD` | 필수 입력값이 누락되었습니다. |
| E200003 | `INVALID_FORMAT` | 입력 형식이 올바르지 않습니다. |
| E200004 | `OUT_OF_RANGE` | 요청 값이 허용 가능한 범위를 벗어났습니다. |

## BUSINESS LOGIC ERRORS

| 코드 | Enum | 메시지 |
| --- | --- | --- |
| E300001 | `BUSINESS_LOGIC_FAILURE` | 요청한 작업 처리 중 비즈니스 로직 오류가 발생했습니다. |
| E300002 | `STATE_NOT_ALLOWED` | 현재 상태에서는 허용되지 않는 작업입니다. |
| E300003 | `DUPLICATE_OPERATION` | 이미 처리된 요청입니다. |
| E300004 | `RESOURCE_LIMIT_EXCEEDED` | 할당 가능한 자원 한도를 초과했습니다. |
| E300005 | `DELETE_FAIL` | 데이터가 삭제되지 않았습니다. (삭제된 데이터가 0개 이하입니다.) |

## FILE / STORAGE ERRORS

| 코드 | Enum | 메시지 |
| --- | --- | --- |
| E400001 | `FILE_UPLOAD_FAILED` | 파일 업로드 중 오류가 발생했습니다. |
| E400002 | `FILE_NOT_FOUND` | 요청한 파일을 찾을 수 없습니다. |
| E400003 | `FILE_SIZE_EXCEEDED` | 파일 사이즈 제한을 초과했습니다. |
| E400004 | `STORAGE_WRITE_FAILED` | 스토리지에 파일을 기록하는 데 실패했습니다. |
| E400005 | `NO_SHEET` | 시트가 없습니다. |
| E400006 | `BLANK_FILE` | 파일이 비어있습니다 |
| E400007 | `FILE_EXTENSION_NOT_ALLOW` | 해당 파일 확장자는 지원하지 않습니다. |
| E400008 | `FILE_DELETE_FAIL` | 파일 삭제중 오류가 발생하였습니다 |

## NETWORK / EXTERNAL API ERRORS

| 코드 | Enum | 메시지 |
| --- | --- | --- |
| E500001 | `API_CALL_FAILED` | 외부 API 호출에 실패했습니다. |
| E500002 | `API_TIMEOUT` | 외부 API 응답 시간이 초과되었습니다. |
| E500003 | `API_INVALID_RESPONSE` | 외부 API가 유효하지 않은 응답을 반환했습니다. |
| E500004 | `NETWORK_ERROR` | 네트워크 통신 오류가 발생했습니다. |

## SYSTEM / SERVER ERRORS

| 코드 | Enum | 메시지 |
| --- | --- | --- |
| E900001 | `NOT_MATCHED_PWD` | 비밀번호가 맞지 않습니다. |
| E900002 | `EMPTY_LOGIN_INFO` | 회원정보가 없습니다. |
| E900003 | `ERROR_LOGIN_PROCESS` | 로그인 프로세스 오류 |
| E900004 | `ALREADY_SIGNED_UP` | 이미 등록된 사용자입니다. |
| E900006 | `ERROR_USER_PENDING` | 계정이 승인대기 상태입니다. |
| E900007 | `ERROR_USER_REJECT` | 해당 계정의 접근을 거부하였습니다. 고객센터로 문의주세요. |

## EMAIL

| 코드 | Enum | 메시지 |
| --- | --- | --- |
| E600001 | `ALREADY_SEND_EMAIL` | 이메일을 보낸지 5분이 경과하지 않았습니다. |
| E600002 | `NOT_REGISTER_THIS_EMAIL` | 등록된 이메일이 아닙니다. |
| E600003 | `NOT_USE_THIS_EMAIL_OR_CODE` | 사용할 수 없는 이메일이나 코드입니다. |

