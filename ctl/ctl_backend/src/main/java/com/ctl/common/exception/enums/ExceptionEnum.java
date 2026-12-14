package com.ctl.common.exception.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum ExceptionEnum {
    // ============================
    // DATABASE / QUERY ERRORS
    // ============================
    DATABASE_ERROR("E000001", "DB 삽입/조회/수정/삭제 과정에서 오류가 발생했습니다."),
    DUPLICATE_KEY("E000002", "중복된 키 값으로 인해 저장에 실패했습니다."),
    DATA_NOT_FOUND("E000003", "요청한 데이터를 찾을 수 없습니다."),
    DATA_INTEGRITY_VIOLATION("E000004", "무결성 제약조건에 의해 작업이 거부되었습니다."),
    QUERY_TIME_OUT("E000005", "DB 쿼리 실행 시간이 초과되었습니다."),
    TRANSACTION_ROLLBACK("E000006", "트랜잭션 롤백이 발생했습니다."),
    LOCK_WAIT_TIMEOUT("E000007", "DB Lock으로 인해 대기 시간 초과가 발생했습니다."),

    // ============================
    // AUTH / LOGIN ERRORS
    // ============================
    AUTHENTICATION_FAILED("E100001", "로그인 인증에 실패했습니다."),
    INVALID_TOKEN("E100002", "유효하지 않은 토큰입니다."),
    TOKEN_EXPIRED("E100003", "토큰이 만료되었습니다."),
    ACCESS_DENIED("E100004", "권한이 없습니다."),
    SESSION_EXPIRED("E100005", "세션이 만료되었습니다."),
    AUTH_FAIL("E100006", "인증에 실패하였습니다. [비밀번호 또는 인증번호가 틀렸거나 인증시각이 지났습니다.]"),
    // ============================
    // VALIDATION ERRORS
    // ============================
    INVALID_PARAMETER("E200001", "잘못된 요청 파라미터입니다."),
    MISSING_REQUIRED_FIELD("E200002", "필수 입력값이 누락되었습니다."),
    INVALID_FORMAT("E200003", "입력 형식이 올바르지 않습니다."),
    OUT_OF_RANGE("E200004", "요청 값이 허용 가능한 범위를 벗어났습니다."),

    // ============================
    // BUSINESS LOGIC ERRORS
    // ============================
    BUSINESS_LOGIC_FAILURE("E300001", "요청한 작업 처리 중 비즈니스 로직 오류가 발생했습니다."),
    STATE_NOT_ALLOWED("E300002", "현재 상태에서는 허용되지 않는 작업입니다."),
    DUPLICATE_OPERATION("E300003", "이미 처리된 요청입니다."),
    COMPANY_CODE_DUPLICATE("E300005", "이미 등록된 업체코드입니다."),
    COMPANY_BUSINESS_NUMBER_DUPLICATE("E300006", "이미 등록된 사업자번호입니다."),
    PART_MASTER_MATERIAL_NUMBER_DUPLICATE("E300007", "이미 등록된 품번입니다."),
    PART_MASTER_COLUMN_LABEL_DUPLICATE("E300012", "이미 등록된 컬럼명입니다."),
    PART_MASTER_COLUMN_HEADER_MISMATCH("E300013", "엑셀 헤더와 파트마스터 컬럼 정의가 일치하지 않습니다."),
    PART_MASTER_VALUE_TYPE_MISMATCH("E300014", "파트마스터 값이 컬럼 데이터 타입과 일치하지 않습니다."),
    DECISION_LOG_ID_DUPLICATE("E300008", "이미 등록된 판단로그 ID입니다."),
    INSTRUCTION_ID_DUPLICATE("E300009", "이미 등록된 지시사항 ID입니다."),
    RULE_ID_DUPLICATE("E300010", "이미 등록된 룰 ID입니다."),
    RESOURCE_LIMIT_EXCEEDED("E300004", "할당 가능한 자원 한도를 초과했습니다."),
    ALREADY_APPROVE_DATA("E300011", "이미 승인된 데이터를 포함하고 있습니다. 업무 진행 현황을 다시 검토해주세요"),

    // ============================
    // FILE / STORAGE ERRORS
    // ============================
    FILE_UPLOAD_FAILED("E400001", "파일 업로드 중 오류가 발생했습니다."),
    FILE_NOT_FOUND("E400002", "요청한 파일을 찾을 수 없습니다."),
    FILE_SIZE_EXCEEDED("E400003", "파일 사이즈 제한을 초과했습니다."),
    STORAGE_WRITE_FAILED("E400004", "스토리지에 파일을 기록하는 데 실패했습니다."),
    NO_SHEET("E400005", "시트가 없습니다."),
    BLANK_FILE("E400006", "파일이 비어있습니다"),
    UPLOAD_DATA_EMPTY("E400010", "업로드할 데이터가 없습니다."),
    FILE_EXTENSION_NOT_ALLOW("E400007", "해당 파일 확장자는 지원하지 않습니다."),
    OCR_UNSUPPORTED_FILE_FORMAT("E400011", "지원하지 않는 파일 형식입니다. PDF 또는 이미지 파일만 가능합니다."),
    OCR_INVOICE_NO_REQUIRED("E400012", "OCR 결과의 Invoice No는 필수입니다."),
    FILE_DELETE_FAIL("E400008", "파일 삭제중 오류가 발생하였습니다"),
    FILE_READ_ERROR("E400009", "파일 읽는 중 오류가 발생하였습니다"),

    // ============================
    // NETWORK / EXTERNAL API ERRORS
    // ============================
    API_CALL_FAILED("E500001", "외부 API 호출에 실패했습니다."),
    API_TIMEOUT("E500002", "외부 API 응답 시간이 초과되었습니다."),
    API_INVALID_RESPONSE("E500003", "외부 API가 유효하지 않은 응답을 반환했습니다."),
    NETWORK_ERROR("E500004", "네트워크 통신 오류가 발생했습니다."),

    // ============================
    // MAIL ERRORS
    // ============================
    MAIL_RECIPIENT_REQUIRED("E600001", "수신 주소는 필수입니다."),
    MAIL_ADDRESS_REQUIRED("E600002", "이메일 주소는 필수입니다."),
    MAIL_SUBJECT_REQUIRED("E600003", "메일 제목은 필수입니다."),
    MAIL_HTML_BODY_REQUIRED("E600004", "HTML 본문은 필수입니다."),
    MAIL_FROM_NOT_CONFIGURED("E600005", "발신 메일 주소(ctl.mail.from)가 설정되지 않았습니다."),
    EMAIL_SEND_FAILED("E600006", "메일 발송에 실패했습니다."),
    MAIL_TEMPLATE_RENDER_FAILED("E600007", "메일 템플릿 렌더링에 실패했습니다."),

    // ============================
    // SYSTEM / SERVER ERRORS
    // ============================
    NOT_MATCHED_PWD("E900001", "비밀번호가 맞지 않습니다."),
    EMPTY_LOGIN_INFO("E900002", "회원정보가 없습니다."),
    ERROR_LOGIN_PROCESS("E900003", "로그인 프로세스 오류"),
    ALREADY_SIGNED_UP("E900004", "이미 등록된 사용자입니다."),
    ERROR_USER_IDLE("E900006", "계정이 유휴 상태입니다."),
    ERROR_USER_LOCKED("E900007", "계정이 잠김 상태입니다."),
    NOT_USING_THIS_ACCOUNT("E900008", "미사용 계정입니다. 관리자에게 문의주세요");

    private final String code;
    private final String message;
}
