package com.healingsam.angeljournal.user.exception.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * Exception code 및 message 일원화용 Enum
 * <p>
 * 코드 넘버링 : 메뉴별로 E0, E1, E2... 로 시작
 */
@Getter
@RequiredArgsConstructor
public enum ExceptionCode {

    //	E0 : 공통 Exception
    DATABASE_ERROR("E000001", "DB 삽입/조회/수정/삭제 과정에서 오류가 발생했습니다."),
    UNKNOWN_ERROR("E000002", "예기치 못한 에러가 발생했습니다."),
    NO_MATCH_DATA("E000003", "데이터가 일치하지 않습니다."),
    NOT_FOUND_ENTITY("E000004", "데이터가 없습니다."),
    INVALID_AUTHENTICATION("E000005", "인증에 실패했습니다."),
    INVALID_AUTHORIZATION("E000006", "권한이 없습니다."),
    EXCEEDED_MAX_LENGTH("E000007", "최대길이를 초과했습니다."),
    INVALID_FORM("E000008", "형식이 잘못되었습니다."),
    DUPLICATE_DATA("E000009", "중복되었습니다."),

    INVALID_TOKEN("E000010", "토큰이 유효하지 않습니다."),

    INVALID_LOGIN_ID("E000011", "아이디가 존재하지 않습니다."),
    INVALID_PASSWORD("E000012", "패스워드가 일치하지 않습니다."),

    GENERATE_TOKEN_FAILED("E000013", "토큰 생성에 실패했습니다."),
    MISSING_CLAIMS("E000014", "토큰에서 CLAIM을 찾을 수 없습니다."),
    EXPIRED_TOKEN("E000015", "토큰이 만료되었습니다."),

    INVALID_CONDITION("E000016", "조건이 일치하지 않습니다."),

    FAILED_REDIRECTION("E000017", "해당 경로로 리다이렉트하는데 실패했습니다."),

    FAILED_PARSING("E000018", "파싱에 실패했습니다."),
    GENERATE_EXCEL_FAILED("E000019", "엑셀파일을 생성하던 도중 예외가 발생했습니다."),
    READ_EXCEL_FAILED("E000020", "엑셀파일을 조회하던 도중 예외가 발생했습니다."),
    NULL_PROCESSING_ERROR("E000021", "NULL에 접근하여 시스템 내부 오류가 발생했습니다."),

    MAIL_FAILED("E000030", "메일전송에 실패했습니다."),

    SAVE_FILE_FAILED("E000031", "파일 저장에 실패했습니다."),
    DELETE_FILE_FAILED("E000032", "파일 삭제에 실패했습니다."),

    EXTENSION_PARSING_FAILED("E000033", "파일에 대하여 확장자 파싱에 실패했습니다."),

    NOT_FOUND_FILE("E000034", "파일이 존재하지 않습니다."),
    FAILED_LOAD_FILE("E000035", "파일 로드에 실패하였습니다."),

    INVALID_DATE_FORMAT("E000042", "잘못된 날짜 형식입니다."),

    INVALID_FOREIGN_KEY("E000043", "잘못된 외래키입니다."),
    NULL_NOT_ALLOWED("E000044", "Null이 허용되지 않습니다."),
    INVALID_VALUE("E000045", "잘못된 값입니다."),
    INVALID_META_DATA("E000046", "파일과 메타 데이터의 개수가 일치하지 않습니다."),

    SERIALIZE_FAILED("E000047", "직렬화 중 오류가 발생했습니다."),
    DESERIALIZE_FAILED("E000048", "역직렬화 중 오류가 발생했습니다."),
    FILE_NOT_FOUND("E000049", "파일 데이터가 존재하지 않습니다."),
    FILE_UPLOAD_FAILED("E000050", "파일 업로드 중 오류가 발생했습니다."),
    FILE_PARENT_DATA_NOT_FOUND("E000051", "상위 항목 데이터가 존재하지 않습니다."),
    FILE_COPY_FAILED("E000052", "파일 복사 중 오류가 발생했습니다."),
    FILE_MOVE_FAILED("E000052", "파일 복사 중 오류가 발생했습니다."),
    FILE_MOCK_DATA_GENERATE_FAILED("E000053", "파일 데이터 생성 중 오류가 발생했습니다."),
    FILE_LOAD_ERROR("E000053", "파일 로드 중 오류가 발생했습니다."),

    //  E01 : Member
    MEMBER_NOT_FOUND_ID("E010001", "존재하지 않는 ID 입니다."),
    MEMBER_ID_MISS("E010002", "유저 ID가 누락되었습니다."),
    BANG_1004_MEMBER_ID_NOT_FOUND("E010003", "해당 천사방 계정 아이디가 존재하지 않습니다."),
    BANG_1004_MEMBER_CHECK_FAILED("E010004", "천사방 계정 인증에 실패하였습니다."),
    BANG_1004_MEMBER_PW_INVALID("E010005", "천사방 계정 비밀번호가 올바르지 않습니다."),
    BANG_1004_MEMBER_CHECK_ERROR("E010006", "천사방 계정 인증 과정 중 오류가 발생하였습니다."),
    MEMBER_FOUND_ID_FAILED("E010007", "아이디 찾기에 실패하였습니다. 입력 정보를 확인해주세요."),
    MEMBER_NOT_FOUND("E010008", "유저 정보가 존재하지 않습니다."),
    BANG_1004_MEMBER_NOT_FOUND("E010009", "천사방 유저 정보가 존재하지 않습니다."),
    BANG_1004_MEDICINE_ITEM_NOT_FOUND("E010010", "천사방 의약품 정보가 존재하지 않습니다."),
    BANG_1004_MEMBER_INVALID_LEVEL("E010011", "천사일지에 가입할 수 없는 계정입니다. ​\r\n"
        + "고객센터로 문의해주세요. 1004bangnet@naver.com ​\r\n"
        + "T.070-7725-1007​"),
    MEMBER_FOUND_PW_FAILED("E010012", "비밀번호 찾기에 실패하였습니다. 입력 정보를 확인해주세요."),


    // E02 : Email Verification
    EMAIL_VERIFICATION_REQUEST_CODE_ERROR("E020001", "이메일 인증번호 요청 처리 중 오류가 발생했습니다."),
    EMAIL_VERIFICATION_CODE_EXPIRE("E020002", "이메일 인증번호 유효기간이 만료되었습니다."),
    EMAIL_VERIFICATION_INFO_MISS("E020003", "이메일 인증 요청 정보가 잘못되었습니다."),
    EMAIL_VERIFICATION_EMAIL_NOT_REQUESTED("E020004", "요청 이력이 없는 이메일 주소입니다."),
    EMAIL_VERIFICATION_CODE_NOT_VALID("E020005", "이메일 인증번호가 잘못되었습니다."),
    EMAIL_VERIFICATION_UPDATE_FAILED("E020006", "이메일 인증 정보 업데이트 중 오류가 발생했습니다."),
    EMAIL_VERIFICATION_SEND_EMAIL_FAILED("E020007", "인증번호 요청 중 오류가 발생하였습니다."),


    // E03 : Admin Medical Survey
    ADMIN_MEDICAL_SURVEY_SCHOOL_OID_MISS("E030001", "학교 정보가 누락되었습니다."),
    ADMIN_MEDICAL_SURVEY_INSERT_ERROR("E030002", "문진표 질문관리 생성 중 오류가 발생하였습니다."),
    ADMIN_MEDICAL_SURVEY_OID_MISS("E030003", "문진표 질문관리 정보가 누락되었습니다."),
    ADMIN_MEDICAL_SURVEY_UPDATE_ERROR("E030004", "문진표 질문관리 수정 중 오류가 발생하였습니다."),
    ADMIN_MEDICAL_SURVEY_NOT_FOUND("E030005", "문진표 질문관리 정보가 존재하지 않습니다."),
    ADMIN_MEDICAL_SURVEY_EXISTS("E030006", "문진표 질문관리 정보가 이미 존재합니다."),


    // E04 : Admin Medical Survey Option
    ADMIN_MEDICAL_SURVEY_OPTION_INSERT_FAILED("E040001", "문진표 질문 옵션 생성 중 오류가 발생하였습니다."),
    ADMIN_MEDICAL_SURVEY_OPTION_DELETE_FAILED("E040002", "문진표 질문 옵션 삭제 중 오류가 발생하였습니다."),


    // E05 : School
    SCHOOL_NOT_FOUND("E050001", "학교 정보가 존재하지 않습니다."),
    SCHOOL_SUB_NOT_CONTAINS("E050002", "해당 학교에는 존재하지 않는 소속 구분입니다."),
    SCHOOL_MEMBER_NOT_BELONG("E050003", "학교 소속 정보가 일치하지 않습니다."),
    SCHOOL_GRADE_INFO_NOT_FOUND("E050004", "학교 학년 정보가 존재하지 않습니다."),
    SCHOOL_SUB_LIST_MISS("E050005", "학교급 정보를 선택해주세요."),
    SCHOOL_ALREADY_BELONG("E050006", "이미 속해있거나, 승인 대기 중인 학교입니다."),
    SCHOOL_SUB_NOT_CONFIGURED("E050015", "학교의 학교 구분이 설정되지 않았습니다."),
    INVALID_SCHOOL_SUB("E050016", "허용되지 않은 학교 구분입니다."),
    SCHOOL_WAITING_OR_BELONG("E050017", "이미 속해 있거나, 승인 대기 중인 학교입니다."),


    // E06 : Student
    STUDENT_NOT_FOUND("E060001", "학생 정보가 존재하지 않습니다."),
    STUDENT_INSERT_ERROR("E060002", "학생 정보 생성 중 오류가 발생하였습니다."),
    STUDENT_DELETE_ERROR("E060003", "학생 정보 삭제 중 오류가 발생하였습니다."),
    STUDENT_FILE_MISS("E060004", "파일을 업로드 해주세요."),
    STUDENT_LIST_NOT_EXISTS("E060005", "학생 목록이 없습니다."),
    STUDENT_HAS_SYMPTOM_TREATMENT("E060006", "증상/처치 기록이 있어 삭제할 수 없습니다."),


    // E07 : Medical Survey
    MEDICAL_SURVEY_NOT_FOUND("E070001", "문진표 정보가 존재하지 않습니다."),
    MEDICAL_SURVEY_ALREADY_TREATMENT("E070002", "이미 진료 중 입니다"),


    // E08 : Diary
    DIARY_FAILED_INSERT("E080001", "일지 저장 중 오류가 발생하였습니다."),
    DIARY_NOT_FOUND("E080002", "일지 정보가 존재하지 않습니다."),
    DIARY_EXISTS("E080003", "일지 정보가 이미 존재합니다."),
    DIARY_CLOSED("E080004", "마감된 일지 입니다."),
    DIARY_TARGET_NOT_FOUND("E080005", "복사 대상 일지 정보가 존재하지 않습니다."),


    // E09 : Banner
    BANNER_NOT_FOUND("E090001", "배너 데이터가 존재하지 않습니다."),


    // E10 : Worker
    WORKER_NOT_FOUND("E100001", "교직원 정보가 존재하지 않습니다."),
    WORKER_LIST_NOT_FOUND("E100002", "교직원 목록이 없습니다."),
    WORKER_DELETE_ERROR("E100003", "교직원 정보 삭제 중 오류가 발생하였습니다."),

    // E11: Token
    TOKEN_EXPIRED("E110001", "토큰의 유효기간이 만료되었습니다."),
    TOKEN_INVALID("E110002", "유효하지 않은 토큰입니다."),
    TOKEN_SIGNATURE_INVALID("E110003", "토큰 서명이 올바르지 않습니다."),
    TOKEN_MALFORMED("E110004", "잘못된 형식의 토큰입니다."),
    TOKEN_UNSUPPORTED("E110005", "지원하지 않는 토큰 형식입니다."),
    TOKEN_EMPTY("E110006", "토큰이 비어 있습니다."),
    TOKEN_UNKNOWN("E110007", "토큰 검증 중 알 수 없는 오류가 발생했습니다."),
    TOKEN_REQUEST_INFO_ERROR("E110008", "토큰 요청 정보가 잘못되었습니다."),

    // E12: Auth
    AUTH_PASSWORD_UPDATE_FAILED("E120001", "비밀번호 변경에 실패하였습니다."),
    AUTH_1004_BANG_MEMBER_NOT_FOUND("E120002", "천사방 계정이 존재하지 않습니다."),
    AUTH_SIGN_UP_FAILED("E120003", "사용자 등록 중 오류가 발생하였습니다."),
    AUTH_MEMBER_ALREADY_EXISTS("E120004", "이미 해당 천사방 계정과 연동된 정보가 존재합니다."),
    AUTH_SIGN_IN_PW_NOT_CORRECT("E120005", "사용자 비밀번호가 올바르지 않습니다."),
    AUTH_SIGN_IN_ERROR("E120006", "로그인 처리 중 오류가 발생하였습니다."),
    AUTH_MEMBER_NOT_INTEGRATE("E120007", "천사방 계정과 연동된 정보가 없습니다."),
    AUTH_SIGN_IN_FAILED("E120008", "로그인에 실패하였습니다."),
    AUTH_NOT_APPROVED("E120009", "승인 대기 중 이거나, 거부 된 상태입니다."),
    AUTH_DENY("E120010", "승인이 반려된 계정입니다."),
    AUTH_WAITING("E120011", "승인 대기 중인 계정입니다."),
    AUTH_REQUIRE_INTEGRATE("E120012", "천사일지 사용자 등록 후 사용해주세요."),
    AUTH_ORIGIN_ACCOUNT_NOT_EXISTS("E120013", "기존 천사일지 계정 정보가 존재하지 않습니다."),
    AUTH_ORIGIN_ACCOUNT_REQUEST("E120014", "기존 천사일지 계정 인증을 다시 진행해주세요."),
    AUTH_ORIGIN_ACCOUNT_REQUIRE("E120015", "기존 천사일지 계정 인증이 필요합니다."),
    AUTH_STATE_DELETED("E120016", "사용 해제된 계정입니다.\n고객센터에 문의해주세요."),
    AUTH_1004_BANG_CLOSED_ACCOUNT("E120017", "탈퇴한 천사방 계정입니다."),

    // E13: Survey
    SURVEY_INSERT_FAILED("E130001", "설문서식 저장 중 오류가 발생하였습니다."),
    SURVEY_NEW_OPTIONS_EMPTY("E130002", "설문서식 객관식 옵션 목록을 추가해주세요."),
    SURVEY_QUESTION_OPTION_INSERT_FAILED("E130003", "설문서식 객관식 옵션 저장 중 오류가 발생하였습니다."),
    SURVEY_ORDER_NOT_SEQUENCE("E130004", "항목의 순서/번호는 1부터 순차적으로 입력되어야 합니다."),
    SURVEY_NOT_FOUND("E130005", "설문서식 정보가 존재하지 않습니다."),
    SURVEY_QUESTION_INSERT_FAILED("E130005", "설문서식 질문 저장 중 오류가 발생하였습니다."),
    SURVEY_DELETE_ERROR("E130006", "설문서식 질문 삭제 중 오류가 발생하였습니다."),
    SURVEY_ANSWER_INSERT_ERROR("E130007", "설문 답변 처리 중 오류가 발생하였습니다."),
    SURVEY_ANSWER_EXISTS("E130008", "해당 설문은 응답이 존재합니다."),

    // E14: Admin Program Management
    ADMIN_PROGRAM_MANAGEMENT_NOT_FOUND("E140001", "프로그램 환결설정 정보가 존재하지 않습니다."),
    ADMIN_PROGRAM_BODY_MAP_YN_MISS("E140002", "인체도 사용 여부를 선택해주세요."),
    ADMIN_PROGRAM_LOG_POPUP_YN_MISS("E140003", "보건이용기록 팝업 표시 유무를 선택해주세요."),
    ADMIN_PROGRAM_TIME_MISS("E140004", "입/퇴실 시간 자동설정 정보를 확인해주세요."),
    ADMIN_PROGRAM_SORT_MISS("E140005", "정렬설정 정보를 확인해주세요."),
    ADMIN_PROGRAM_EXIT_TIME_MISS("E140004", "퇴실 시간 사용 정보를 확인해주세요."),


    // E15: Diary Log
    DIARY_LOG_EXIT_TIME_MISS("E150001", "퇴실시간 정보가 누락되었습니다."),
    DIARY_LOG_CLOSED("E150002", "마감된 일지 기록 입니다."),
    DIARY_LOG_NOT_FOUND("E150003", "일지 기록 정보가 존재하지 않습니다."),
    DIARY_LOG_UPDATE_ERROR("E150004", "일지 기록 정보 업데이트 중 오류가 발생하였습니다."),
    DIARY_LOG_INSERT_ERROR("E150005", "일지 기록 생성 중 오류가 발생하였습니다."),
    DIARY_LOG_ROLL_BACK_DATA_NOT_FOUND("E150006", "실행 취소 할 기록이 없습니다."),
    DIARY_LOG_EXCEL_APPROVAL_FIRST_INFO_MISS("E150007", "결재선 정보를 입력해주세요."),
    DIARY_LOG_MODIFY_ERROR("E150008", "일지 기록 수정 중 오류가 발생하였습니다."),
    DIARY_LOG_ROLL_BACK_ERROR("E150008", "실행 취소 오류가 발생하였습니다."),
    DIARY_LOG_STATUS_LIST_EMPTY("E150009", "보건실 이용현황 목록이 없습니다."),
    DIARY_LOG_OTHER_TRANSFER_ERROR("E150010", "타일지 이관 중 오류가 발생하였습니다."),
    DIARY_LOG_SAME_HISTORY("E150011", "동일한 보건 기록입니다."),


    // E16: Symptom
    SYMPTOM_LIST_NOT_CONTAINS("E160001", "증상 정보가 잘못되었습니다."),
    SYMPTOM_CATEGORY_NOT_FOUND("E160002", "증상 계통 정보가 존재하지 않습니다."),
    SYMPTOM_NOT_FOUND("E160003", "병명 정보가 존재하지 않습니다."),
    SYMPTOM_DELETE_FAILED("E160004", "병명 정보 삭제 중 오류가 발생하였습니다."),

    // E17: Symptom Log
    SYMPTOM_LOG_INSERT_FAILED("E170001", "증상 로그 저장 중 오류가 발생하였습니다."),
    SYMPTOM_LOG_DELETE_FAILED("E170002", "증상 로그 삭제 중 오류가 발생하였습니다."),
    SYMPTOM_LOG_NOT_FOUND("E160002", "증상 기록 정보가 존재하지 않습니다."),
    SYMPTOM_LOG_DUPLICATE("E160003", "이미 등록된 증상입니다."),

    // E18: Treatment Log
    TREATMENT_LOG_REQUEST_ERROR("E180001", "처치 요청 정보를 확인해주세요."),
    TREATMENT_LOG_INSERT_FAILED("E180002", "처치 기록 저장 중 오류가 발생하였습니다."),
    TREATMENT_LOG_HEALTH_GUILD_MISS("E180003", "보건지도 내용을 입력해주세요."),
    TREATMENT_LOG_BED_REST_TIME_MISS("E180004", "침상안정 시간 정보를 입력해주세요."),
    TREATMENT_LOG_VS_INFO_MISS("E180005", "V/S 측정 정보를 입력해주세요."),
    TREATMENT_LOG_PAIN_SCALE_MISS("E180006", "통증척도 정보를 입력해주세요."),
    TREATMENT_LOG_DETAIL_MISS("E180007", "처치 상세 정보를 입력해주세요."),
    TREATMENT_LOG_NOT_FOUND("E180008", "처치 기록 정보가 존재하지 않습니다."),
    TREATMENT_LOG_DELETE_FAILED("E180009", "처치 기록 삭제 중 오류가 발생하였습니다."),

    // E19: Admin Health Management Method
    ADMIN_HEALTH_MANAGEMENT_METHOD_NOT_FOUND("E190001", "건강관리 쪽지 관리 정보가 존재하지 않습니다."),
    ADMIN_HEALTH_MANAGEMENT_METHOD_INSERT_FAILED("E190002", "건강관리 쪽지 관리 정보 생성 중 오류가 발생하였습니다."),
    ADMIN_HEALTH_MANAGEMENT_METHOD_UPDATE_FAILED("E190003", "건강관리 쪽지 관리 정보 수정 중 오류가 발생하였습니다."),
    ADMIN_HEALTH_MANAGEMENT_METHOD_DELETE_FAILED("E190004", "건강관리 쪽지 관리 정보 삭제 중 오류가 발생하였습니다."),

    // E20: Diary Log File
    DIARY_LOG_FILE_INSERT_FAILED("E200001", "일지 로그 파일 데이터 저장 중 오류가 발생하였습니다."),

    // E21: My Treatment
    MY_TREATMENT_SYMPTOM_CATEGORY_INFO_INSERT_FAILED("E210001", "맞춤 처방 증상계통 정보 저장 중 오류가 발생하였습니다."),
    MY_TREATMENT_TREATMENT_INFO_INSERT_FAILED("E210002", "맞춤 처방 처치 정보 저장 중 오류가 발생하였습니다."),
    MY_TREATMENT_TREATMENT_MEDICINE_INFO_INSERT_FAILED("E210003",
        "맞춤 처방 처치 의약품 정보 저장 중 오류가 발생하였습니다."),
    MY_TREATMENT_SYMPTOM_INFO_INSERT_FAILED("E210004",
        "맞춤 처방 증상 정보 저장 중 오류가 발생하였습니다."),
    MY_TREATMENT_DELETE_FAILED("E210005",
        "맞춤 처방 정보 삭제 중 오류가 발생하였습니다."),
    MY_TREATMENT_NOT_FOUND("E210006",
        "맞춤 처방 정보가 존재하지 않습니다."),
    MY_TREATMENT_SYMPTOM_CATEGORY_DELETE_NOT_ALLOW("E210007",
        "맞춤 처방 증상계통 정보는 단일 삭제할 수 없습니다."),
    MY_TREATMENT_LIST_NOT_FOUND("E210008",
        "맞춤 처방 목록이 없습니다."),
    MY_TREATMENT_SYMPTOM_NOT_FOUND("E210009",
        "맞춤 처방 증상 정보가 존재하지 않습니다."),
    MY_TREATMENT_SYMPTOM_INSERT_ERROR("E210010",
        "맞춤 처방 증상 추가 중 오류가 발생하였습니다."),
    MY_TREATMENT_SYMPTOM_DELETE_ERROR("E210011",
        "맞춤 처방 증상 삭제 중 오류가 발생하였습니다."),
    MY_TREATMENT_TREATMENT_NOT_FOUND("E210012",
        "맞춤 처방 처치 정보가 존재하지 않습니다."),
    MY_TREATMENT_TREATMENT_INSERT_ERROR("E210013",
        "맞춤 처방 처치 추가 중 오류가 발생하였습니다."),
    MY_TREATMENT_TREATMENT_DELETE_ERROR("E210014",
        "맞춤 처방 처치 삭제 중 오류가 발생하였습니다."),


    // E22: Health Room Pass
    HEALTH_ROOM_PASS_NOT_FOUND("E220001", "보건실 이용 확인증 정보가 존재하지 않습니다."),
    HEALTH_ROOM_PASS_INSERT_ERROR("E220002", "보건실 이용 확인증 생성 중 오류가 발생하였습니다."),
    HEALTH_ROOM_PASS_UPDATE_ERROR("E220003", "보건실 이용 확인증 수정 중 오류가 발생하였습니다."),
    HEALTH_ROOM_PASS_ALREADY_EXISTS("E220004", "보건실 이용 확인증 정보가 이미 존재합니다."),

    // E23: Health Management Method
    HEALTH_MANAGEMENT_METHOD_NOT_FOUND("E230001", "건강관리 쪽지 정보가 존재하지 않습니다."),
    HEALTH_MANAGEMENT_METHOD_INSERT_ERROR("E230002", "건강관리 쪽지 생성 중 오류가 발생하였습니다."),
    HEALTH_MANAGEMENT_METHOD_UPDATE_ERROR("E230003", "건강관리 쪽지 수정 중 오류가 발생하였습니다."),
    HEALTH_MANAGEMENT_METHOD_ALREADY_EXISTS("E230004", "건강관리 쪽지 정보가 이미 존재합니다."),

    // E24: Medicine
    MEDICINE_INSERT_FAILED("E240001", "의약품 등록 중 오류가 발생하였습니다."),
    MEDICINE_NOT_FOUND("E240002", "의약품 정보가 존재하지 않습니다."),
    MEDICINE_STOCK_LIST_NOT_FOUND("E240003", "의약품 재고 목록이 없습니다."),
    MEDICINE_ALREADY_REGISTERED("E240004", "이미 등록 된 약품입니다."),
    MEDICINE_STOCK_NOT_FOUND("E240005", "의약품 재고 입력 정보가 존재하지 않습니다."),
    MEDICINE_DRUG_CODE_NOT_FOUND("E240006", "의약품 바코드 정보가 없습니다."),
    MEDICINE_STOCK_DELETE_ERROR("E240007", "재고/보정 목록 삭제 중 오류가 발생하였습니다."),

    // E25: Medicine Request
    MEDICINE_REQUEST_INSERT_ERROR("E250001", "의약품 등록 요청 처리 중 오류가 발생하였습니다."),
    MEDICINE_REQUEST_UPDATE_ERROR("E250002", "의약품 등록 정보 수정 중 오류가 발생하였습니다."),
    MEDICINE_REQUEST_NOT_FOUND("E250003", "의약품 등록 정보가 존재하지 않습니다."),

    // E26 : External Person
    EXTERNAL_PERSON_INSERT_ERROR("E260001", "외부인 정보 생성 중 오류가 발생하였습니다."),
    EXTERNAL_PERSON_GRADE_MISS("E260002", "학년 정보를 입력해주세요."),
    EXTERNAL_PERSON_NOT_FOUND("E260003", "외부인 정보가 존재하지 않습니다."),
    EXTERNAL_PERSON_STUDENT_NOT_FOUND("E260004", "외부 학생 정보가 존재하지 않습니다."),
    EXTERNAL_PERSON_DUPLICATE_ES("E260005",
        "동일한 이름(또는 동일 학년·이름)이 이미 존재합니다.\r\n"
        + "구분을 위해 홍길동A, 홍길동B와 같이 입력을 권장드립니다."),
    EXTERNAL_PERSON_DUPLICATE_EP("E260006",
        "동일한 이름(또는 동일 학년·이름)이 이미 존재합니다.\r\n"
        + "구분을 위해 홍길동A, 홍길동B와 같이 입력을 권장드립니다."),
    
    // E27: Diary Log Run History
    DIARY_LOG_RUN_HISTORY_INSERT_ERROR("E270001", "실행 기록 저장 중 오류가 발생하였습니다."),

    // E28: Member School
    MEMBER_SCHOOL_DELETE_ERROR("E280001", "학교 소속 정보 삭제 중 오류가 발생하였습니다."),
    MEMBER_SCHOOL_INSERT_ERROR("E280002", "학교 소속 정보 생성 중 오류가 발생하였습니다."),
    MEMBER_SCHOOL_UPDATE_ERROR("E280003", "학교 소속 정보 수정 중 오류가 발생하였습니다."),
    MEMBER_SCHOOL_NOT_FOUND("E280004", "학교 소속 정보가 존재하지 않습니다."),
    MEMBER_SCHOOL_HAS_ADMIN("E280005", "선생님(정) 권한을 가지고 있습니다.\n해당 권한을 양도하신 후 다시 시도해주세요."),
    MEMBER_SCHOOL_HAS_ADMIN_OR_WAITING("E280005",
        "선생님(정) 권한을 가지고 있습니다.\n해당 권한을 양도하거나, 대기자 목록을 정리 후 다시 시도해주세요."),
    MEMBER_SCHOOL_MEMBER_NOT_FOUND("E280006", "학교에 속하지 않은 사용자 입니다."),
    MEMBER_SCHOOL_NOT_ADMIN("E280007", "선생님(정) 권한을 가지고 있지 않습니다."),
    MEMBER_SCHOOL_ADD_LIMIT("E280008", "최대 등록 가능한 학교 수는 1개입니다.\n추가 등록을 원하실 경우 고객센터로 문의해 주세요."),
    MEMBER_SCHOOL_ALREADY_WAITING_ADMIN("E280009", "관리자 승인 대기 중인 학교입니다."),

    // E28: Admin Member
    ADMIN_MEMBER_ADMIN_OUT_DENY("E290001", "선생님(정) 권한 사용자는 내보낼 수 없습니다."),
    ADMIN_MEMBER_SEND_OUT_ERROR("E290002", "사용자 내보내기 중 오류가 발생하였습니다."),
    ADMIN_MEMBER_ALREADY_ADMIN("E290003", "이미 선생님(정) 권한을 가진 사용자 입니다."),
    ADMIN_MEMBER_ALLOW_ERROR("E280007", "사용자 승인 처리 중 오류가 발생하였습니다."),
    ADMIN_MEMBER_DENY_ERROR("E280008", "사용자 반려 처리 중 오류가 발생하였습니다."),

    // E32: SMS Verification (SMS 인증)
    SMS_SERVICE_DISABLED("E320001", "SMS 서비스가 비활성화되어 있습니다."),
    SMS_VERIFICATION_REQUEST_CODE_ERROR("E320002", "SMS 인증번호 요청 처리 중 오류가 발생했습니다."),
    SMS_VERIFICATION_CODE_EXPIRE("E320003", "SMS 인증번호 유효기간이 만료되었습니다."),
    SMS_VERIFICATION_PHONE_NOT_REQUESTED("E320004", "요청 이력이 없는 전화번호입니다."),
    SMS_VERIFICATION_CODE_NOT_VALID("E320005", "SMS 인증번호가 잘못되었습니다."),
    SMS_VERIFICATION_UPDATE_FAILED("E320006", "SMS 인증 정보 업데이트 중 오류가 발생했습니다."),
    SMS_VERIFICATION_SEND_SMS_FAILED("E320007", "SMS 발송 중 오류가 발생하였습니다."),
    SMS_VERIFICATION_INVALID_PHONE_FORMAT("E320008", "올바른 휴대폰번호 형식이 아닙니다."),
    SMS_SOCKET_CONNECTION_FAILED("E320009", "SMS 서버 연결에 실패했습니다. 잠시 후 다시 시도해주세요."),
    SMS_SOCKET_TIMEOUT("E320010", "SMS 발송 타임아웃이 발생했습니다. 잠시 후 다시 시도해주세요."),
    SMS_INVALID_RESPONSE("E320011", "SMS 서버로부터 잘못된 응답을 받았습니다."),

    // E30: Community
    COMMUNITY_NOT_FOUND("E300001", "커뮤니티 게시글 정보가 존재하지 않습니다."),
    COMMUNITY_INSERT_ERROR("E300002", "커뮤니티 게시글 생성 중 오류가 발생하였습니다."),
    COMMUNITY_UPDATE_ERROR("E300003", "커뮤니티 게시글 수정 중 오류가 발생하였습니다."),

    // E31: Reply (댓글)
    COMMUNITY_DELETE_ERROR("E310004", "게시글 삭제 중 오류가 발생하였습니다."),
    
    REPLY_NOT_FOUND("E310001", "댓글 정보가 존재하지 않습니다."),
    REPLY_INSERT_ERROR("E310002", "댓글 생성 중 오류가 발생하였습니다."),
    REPLY_UPDATE_ERROR("E310003", "댓글 수정 중 오류가 발생하였습니다."),
    REPLY_DELETE_ERROR("E310004", "댓글 삭제 중 오류가 발생하였습니다."),
    REPLY_PARENT_NOT_FOUND("E310005", "부모 댓글 정보가 존재하지 않습니다."),
    REPLY_FILE_COUNT_EXCEEDED("E310006", "댓글 첨부파일은 최대 5개까지만 업로드할 수 있습니다."),
    REPLY_TOTAL_FILE_COUNT_EXCEEDED("E310007", "댓글의 전체 첨부파일은 최대 5개까지만 등록할 수 있습니다."),


    // E32: Usage Status (이용현황)
    HIGH_FREQUENCY_LIST_EMPTY("E320001", "다빈도 이용학생 현황 목록이 없습니다."),
    HOSPITAL_TRANSFER_LIST_EMPTY("E320002", "병원이송현황 목록이 없습니다."),
    HEALTH_CONSULTATION_LIST_EMPTY("E320003", "건강상담 이용현황 목록이 없습니다."),
    HEALTH_CONSULTANT_CARD_NOT_FOUND("E320004", "건강상담 카드 데이터가 없습니다."),
    HOSPITAL_TRANSFER_NOT_FOUND("E320005", "병원이송 기록 데이터가 없습니다."),
    HOSPITAL_TRANSFER_EXIST_AS_DIARY_LOG("E320006", "해당 보건기록의 병원이송 기록 데이터가 이미 존재합니다."),
    HEALTH_CONSULTATION_CARD_EXIST_AS_DIARY_LOG("E320007", "해당 보건기록의 건강상담 카드 데이터가 이미 존재합니다."),
    HEALTH_CONSULTANT_CARD_LAST_NOT_FOUND("E320008", "최근에 입력된 건강상담 카드 데이터가 없습니다."),

    // E34: Admin School
    ADMIN_SCHOOL_WAITING_NOT_FOUND("E340001", "승인 대기 정보를 찾을 수 없습니다."),

    // E99: Internal Server Error
    INTERNAL_SERVER_ERROR("E990001", "시스템 내부 오류가 발생했습니다.");
    private final String code;
    private final String message;
}
