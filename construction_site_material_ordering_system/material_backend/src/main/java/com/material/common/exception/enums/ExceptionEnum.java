package com.material.common.exception.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * Exception code 및 message 일원화용 Enum
 * <p>
 * 코드 넘버링 : 메뉴별로 E0, E1, E2... 로 시작
 */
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
    RESOURCE_LIMIT_EXCEEDED("E300004", "할당 가능한 자원 한도를 초과했습니다."),
    
    // ============================
    // FILE / STORAGE ERRORS
    // ============================
    FILE_UPLOAD_FAILED("E400001", "파일 업로드 중 오류가 발생했습니다."),
    FILE_NOT_FOUND("E400002", "요청한 파일을 찾을 수 없습니다."),
    FILE_SIZE_EXCEEDED("E400003", "파일 사이즈 제한을 초과했습니다."),
    STORAGE_WRITE_FAILED("E400004", "스토리지에 파일을 기록하는 데 실패했습니다."),

    // ============================
    // NETWORK / EXTERNAL API ERRORS
    // ============================
    API_CALL_FAILED("E500001", "외부 API 호출에 실패했습니다."),
    API_TIMEOUT("E500002", "외부 API 응답 시간이 초과되었습니다."),
    API_INVALID_RESPONSE("E500003", "외부 API가 유효하지 않은 응답을 반환했습니다."),
    NETWORK_ERROR("E500004", "네트워크 통신 오류가 발생했습니다."),

    // ============================
    // SYSTEM / SERVER ERRORS
    // ============================
    NOT_MATCHED_PWD("E900001", "비밀번호가 맞지 않습니다."),
    EMPTY_LOGIN_INFO("E900002", "회원정보가 없습니다."),
    ERROR_LOGIN_PROCESS("E900003", "로그인 프로세스 오류"),
    ALREADY_SIGNED_UP("E900004", "이미 등록된 사용자입니다."),
    DUPLICATE_HASOWNCOMPANY("E900005", "이미 회사등록요청이 완료 된 계정입니다."),
    ERROR_USER_PENDING("E900006", "계정이 승인대기 상태입니다."),
    ERROR_USER_REJECT("E900007", "해당 계정의 접근을 거부하였습니다. 고객센터로 문의주세요."),

    // ============================
    // PURCHASE REQUEST ERRORS
    // ============================
    ALREADY_STATUS_IS_ORDER_COMPLETED("E600001", "이미 발주완료된 구매 요청입니다."),
    DO_NOT_UPDATE_ANOTHER_PURCHASE_REQUEST("E600002", "다른 사람의 구매요청 내역을 변경할 수 없습니다."),

    // ============================
    // Material ERRORS
    // ============================
    OVERLAP_MATERIAL_DATA("E700001", "해당 자재 DATA가 이미 존재합니다."),
    DO_NOT_CHANGE_OTHER_SITE_MATERIAL("E700002", "다른 현장의 자재로 바꿀 수 없습니다."),
    INVALID_NESTED_BRACES("E700003","중괄호 중첩은 허용되지 않습니다."),

    // ============================
    // ROLE ERRORS
    // ============================
    SITE_ACCESS_DENIED("E800001", "이 현장에 소속돠어있지 않거나 권한이 낮아 작업을 수행할 수 없습니다."),
    SITE_HAS_NOT_THIS_TEAM("E800002", "변경하려는 팀이 해당 현장에 포함되어있지 않습니다."),

    // ============================
    // TEAM / VENDOR ERRORS
    // ============================
    ALREADY_REGISTERED_TEAM("E810001", "이미 등록된 팀명 입니다."),
    ALREADY_REGISTERED_VENDOR("E810002", "이미 등록된 거래처 입니다.")
    ;
    private final String code;
    private final String message;
}
