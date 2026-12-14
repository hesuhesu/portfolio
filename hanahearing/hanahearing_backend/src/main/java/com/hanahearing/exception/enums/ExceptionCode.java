package com.hanahearing.exception.enums;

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
	REFRESH_TOKEN_REQUIRED("E000034", "리프레시 토큰이 없습니다."),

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

	INVALID_DATE_FORMAT("E000042", "잘못된 날짜 형식입니다."),

	INVALID_FOREIGN_KEY("E000043", "잘못된 외래키입니다."),
	NULL_NOT_ALLOWED("E000044", "Null이 허용되지 않습니다."),
	INVALID_VALUE("E000045", "잘못된 값입니다."),
	INVALID_META_DATA("E000046", "파일과 메타 데이터의 개수가 일치하지 않습니다."),

	INVALID_USER_INFO("E000047", "입력하신 ID와 사용자 정보가 일치하지 않습니다.(이름, 이메일 주소를 확인해주세요)"),

	INVALID_FRANCHISE_DATA("E000048", "가맹점 정보가 없습니다."),
	INVALID_REQUEST("E000049", "잘못된 요청입니다."),
	SERVICE_JOURNEY_CHECKLIST_UNCHECK_FORBIDDEN(
			"E000050",
			"조건을 만족하는 체크 항목은 해제할 수 없습니다."),
	SERVICE_JOURNEY_STEP_EDIT_LOCKED(
			"E000051",
			"해당 여정 스텝은 수정 기간이 지났습니다. 본부 롤백 요청이 필요합니다."),
	SERVICE_JOURNEY_ROLLBACK_NOT_ALLOWED(
			"E000052",
			"여정 스텝 롤백 요청을 할 수 없는 상태입니다."),
	SERVICE_JOURNEY_ROLLBACK_ALREADY_PENDING(
			"E000053",
			"이미 대기 중인 여정 롤백 요청이 있습니다."),
	SERVICE_JOURNEY_ROLLBACK_NOT_FOUND(
			"E000054",
			"여정 롤백 요청을 찾을 수 없습니다."),

	// E01 : 상품 Product
	INVALID_PRODUCT_ID("E010001", "DB에 해당 ID의 상품이 존재하지 않습니다."),
	PRODUCT_DETAIL_FAILED("E010002", "해당 상품의 상세 정보를 조회할 수 없습니다."),
	INVALID_CATEGORY_ID("E010003", "DB에 해당 ID의 상품 종류가 존재하지 않습니다."),
	INVALID_MANUFACTURER_ID("E010004", "DB에 해당 ID의 제조사가 존재하지 않습니다."),
	INVALID_PLATFORM_ID("E010005", "DB에 해당 ID의 플랫폼이 존재하지 않습니다."),
	PLATFORM_DELETE_BLOCKED_BY_ACTIVE_PRODUCT(
			"E010011",
			"연결된 상품이 있어 삭제할 수 없습니다."),
	INVALID_HEARING_AID_TYPE_ID("E010006", "DB에 해당 ID의 보청기 타입이 존재하지 않습니다."),
	INVALID_HEARING_AID_OUTPUT_ID("E010007", "DB에 해당 ID의 보청기 출력이 존재하지 않습니다."),
	PRODUCT_INSERT_FAILED("E010008", "상품 등록을 실패했습니다."),
	CATEGORY_INFO_INSERT_FAILED("E010009", "분류 정보 등록을 실패했습니다."),
	INVALID_HEARING_AID_BATTERY_ID("E010010", "DB에 해당 ID의 보청기 배터리가 존재하지 않습니다."),

	// E02 : 입고 Incoming
	INVALID_INCOMING_ID("E020001", "DB에 해당 ID의 입고가 존재하지 않습니다."),
	INVALID_INCOMING_ITEM_ID("E020002", "입고 품목이 존재하지 않습니다."),
	INVALID_INVENTORY_ID("E020003", "재고 ID가 존재하지 않습니다."),
	CANNOT_CANCEL_INCOMING_WITH_SOLD_ITEM("E020004", "판매된 재고가 있어 입고를 취소할 수 없습니다."),
	NO_COLOR_NO_SERIAL_NO_REMARKS("E020005", "입고 품목의 색상, 시리얼 번호, 비고는 필수입력 값입니다."),
	PLEASE_SELECT_FRANCHISE("E020006", "가맹점을 선택해주세요"),

	// E03 : 예치금/후입금
	INSUFFICIENT_BALANCE("E030001", "예치금 잔액이 부족합니다."),
	NO_REF_TABLE("E030002", "참조할 테이블 정보가 없습니다."),
	INVALID_DEPOSIT_ID("E030003", "DB에 해당 ID의 예치금 내역이 존재하지 않습니다."),
	INVALID_POSTPAID_ID("E030004", "DB에 해당 ID의 후입금 내역이 존재하지 않습니다."),
	NO_INVOICE_INFO("E030005", "해당 ID의 미수 청구서 내역이 존재하지 않습니다."),
	NO_REF_ID("E030006", "참조할 ID 정보가 없습니다."),
	NOT_FOUND_DEPOSIT_PAYMENT_DATA("E030007", "예치금 결제 내역 데이터가 없습니다."),
	NOT_FOUND_REMAINING_DEPOSIT_DATA("E030008", "예치금 잔액 데이터가 없습니다."),
	INVALID_POSTPAID_AMOUNT("E030008", "데이터와 미수금 잔액이 다릅니다."),

	// E04 : 주문
	NOT_FOUND_INICIS_PAYMENT_DATA("E040001", "이니시스 결제 데이터 내역이 없습니다."),
	ORDERS_DELETE_FAILED("E040002", "주문 삭제에 실패했습니다."),
	ORDERS_NOT_FOUND("E040003", "주문 정보를 찾을 수 없습니다."),
	ORDERS_FRANCHISE_MISMATCH("E040004", "주문의 지점 정보가 일치하지 않습니다."),
	DEPOSIT_PAYMENT_FAILED("E040005", "예치금 결제 처리 중 오류가 발생했습니다."),
	ORDERS_TAX_INVOICE_ISSUE_FAILED("E040006", "세금계산서 발행에 실패했습니다."),
	UNPAID_AMOUNT_LIMIT("E040007", "미수금이 한도를 초과했습니다."),
	OVERDUE_UNPAID_EXISTS("E040009", "미납기한 2개월 경과로 주문이 불가합니다"),
	ALREADY_CHECKED_ORDER("E040008", "이미 처리된 주문입니다."),

	// E05 : 매입, 매출입
	NO_PURCHASE_HISTORY_DATA("E050001", "DB에 해당 매입 이력이 없습니다."),
	NO_PURCHASE_DATA("E050002", "DB에 해당 매입 정보가 없습니다."),
	ALREADY_PAID_ORDER("E050003", "이미 결제된 주문은 삭제할 수 없습니다."),

	// E06 : 가맹점
	INVALID_CORP_NUM("E060001", "사업자 번호 형식이 올바르지 않습니다."),
	INVALID_CERT_KEY("E060002", "인증키 형식이 올바르지 않습니다."),
	NO_FRANCHISE_DATA("E060003", "해당 가맹점이 존재하지 않습니다."),
	NO_FRANCHISE_BANK_DATA("E060004", "가맹점 가상계좌는 필수 항목입니다."),
	INVALID_BANK_DATA("E060005", "가맹점 계좌는 숫자만 입력해야 합니다."),
	DUPLICATE_BANK_DATA("E060006", "이미 등록된 가상 계좌입니다"),
	FRANCHISE_INVALID_PRINT_AUTHORITY("E060007", "올바르지 않은 가맹점 인쇄 권한이 있습니다."),
	FRANCHISE_FAILED_EDIT_PRINT_AUTHORITY("E060007", "인쇄 권한 편집 도중 오류가 발생했습니다."),
	FRANCHISE_FAILED_UPDATE_USER_MAIN("E060008", "직원 대표자 설정 중 오류가 발생했습니다."),
	FRANCHISE_PREVENT_REMOVE_MAIN_FROM("E060009", "대표자"),

	//– E07 : 설문조사 Survey
	FAILED_MODIFY_SURVEY("E070001", "진행중인 설문은 수정할 수 없습니다."),
	INVALID_SURVEY_STATUS("E070002", "설문이 진행중이 아닙니다."),
	FAILED_MODIFY_SURVEY_HAS_ANSWER("E070003", "이미 응답이 있어 수정할 수 없습니다."),

	// E08 : 통계
	// (아직 항목 없음)

	// E09 : 판매
	SALE_FAILED_INSERT_DETAIL("E090001", "판매 등록 중 오류가 발생했습니다."),
	SALE_FAILED_FORBID_PARTIAL_CANCEL_ON_PAID("E090002", "결제 완료된 건은 부분 취소할 수 없습니다."),
	SALE_FAILED_UPDATE_DETAIL("E090003", "판매 수정 중 오류가 발생했습니다."),
	SALE_FAILED_GET_DETAIL("E090004", "해당 판매 건의 상세 정보를 조회할 수 없습니다."),
	SALE_FAILED_UPDATE_DELIVER_SIGNATURE("E090005", "판매 인도 완료 처리 중 오류가 발생했습니다."),
	SALE_FAILED_UPDATE_DELIVER_SIGNATURE_CANCEL("E090006", "판매 인도 완료 취소 중 오류가 발생했습니다."),
	SALE_FAILED_PRINT_DELIVER("E090007", "인도완료증 출력 중 오류가 발생했습니다."),
	SALE_FAILED_PRINT_DELIVER_BY_CHANGE_DELIVER_STATUS("E090008", "인도완료증 출력 중 오류가 발생했습니다."),
	SALE_FAILED_REFUND_BY_NOT_CANCELED_PAYMENT("E090009", "결제 취소가 되지 않은 건이 있어 판매 취소할 수 없습니다."),
	SALE_FAILED_REFUND("E090010", "판매 취소 중 오류가 발생했습니다."),
	SALE_FAILED_DELIVER_FORBID_INCOMING_INCOMPLETE("E090011", "입고 완료 되지 않은 상품이 있어 인도 완료 할 수 없습니다."),
	PRESALE_ITEM_CANCELED("E090012", "취소된 선결제 품목은 주문에 넣을 수 없습니다."),
	PRESALE_ITEM_NOT_FOUND("E090013", "선결제 품목 정보를 찾을 수 없습니다."),
	PRESALE_ITEM_SIDE_MISMATCH("E090014", "선결제 품목의 방향과 일치하지 않습니다."),
	PRESALE_ITEM_QUANTITY_INVALID("E090015", "선결제 품목의 수량은 1개만 가능합니다."),
	PRESALE_ORDER_DOCUMENT_CUSTOMER_NAME_REQUIRED("E090016", "선결제 상품의 주문서에는 고객명이 필수입니다."),
	SALE_PRICE_BELOW_PAID_TOTAL(
			"E090017",
			"품목 판매가 합계는 이미 결제된 금액보다 작을 수 없습니다."),
	SALE_PAYMENT_AMOUNT_EXCEEDS_UNPAID("E090018", "결제 금액이 미수금을 초과합니다."),
	SALE_FAILED_UPDATE_PAYMENT_PAY_DATE("E090019", "결제 일시 수정 중 오류가 발생했습니다."),

	// E10 : 상담
	CONSULTATION_FAILED_INSERT("E100001", "상담 등록 중 오류가 발생했습니다."),
	CONSULTATION_FAILED_UPDATE("E100002", "상담 수정 중 오류가 발생했습니다."),
	CONSULTATION_FAILED_DELETE("E100003", "상담 삭제 중 오류가 발생했습니다."),
	CONSULTATION_FAILED_INSERT_CUSTOMER_HEARING_AID("E100003", "보유 보청기 등록 중 오류가 발생했습니다."),
	CONSULTATION_FAILED_DELETE_CUSTOMER_HEARING_AID("E100003", "보유 보청기 삭제 중 오류가 발생했습니다."),

	//	E11 : 고객
	FAILED_TO_CREATE_CUSTOMER("E110001", "고객 등록이 실패했습니다."),
	DUPLICATE_CUSTOMER_EXISTS("E110002", "동일 이름 또는 연락처의 고객이 이미 존재합니다."),
	DUPLICATE_DEFAULT_NUMBER("E110004", "대표번호는 하나만 설정할 수 있습니다."),
	DUPLICATE_PHONE_NUMBER("E110005", "중복된 연락처가 존재합니다."),
	NO_CHARGE_DATA("E110008", "담당직원 ID가 존재하지않습니다."),
	REQUIRED_MAIN_COMPLAINT("E110090", "AI 분석 오류, 주 호소사항을 입력해주세요."),
	REQUIRED_CUSTOMER_AGE("E110091", "AI 분석 오류, 고객 연령대를 선택해주세요."),
	REQUIRED_CUSTOMER_GENDER("E110092", "AI 분석 오류, 고객 성별을 선택해주세요"),
	MO_APP_CODE_NOT_FOUND("E110093", "모바일 앱코드가 발급되지 않았습니다."),
	MO_APP_CODE_ISSUE_FAILED("E110094", "모바일 앱코드 발급에 실패했습니다."),
	LISTENING_RECORD_ROUND_NOT_FOUND("E110095", "청취기록 회차 정보가 존재하지 않습니다."),

	// E12 : 반품
	RETURNS_FAILED_SEARCH("E120001", "반품 목록 조회 중 오류가 발생했습니다."),
	RETURNS_FAILED_SEARCH_DETAIL("E120002", "반품 정보 조회 중 오류가 발생했습니다."),
	RETURNS_FAILED_INSERT("E120003", "반품 등록 중 오류가 발생했습니다."),
	RETURNS_FAILED_INSERT_BY_NO_ITEMS("E120004", "반품할 항목이 없습니다."),
	RETURNS_FAILED_ACCEPT("E120005", "반품 승인 중 오류가 발생했습니다."),
	RETURNS_FAILED_REJECT("E120006", "반품 거절 중 오류가 발생했습니다."),
	RETURNS_FAILED_DONE("E120007", "반품 처리 완료 중 오류가 발생했습니다."),
	RETURNS_FAILED_CANCEL("E120008", "반품 취소 중 오류가 발생했습니다."),
	RETURNS_FAILED_CHANGE_STATUS("E120009", "반품 상태 변경 중 오류가 발생했습니다."),
	RETURNS_FAILED_BANK_TRANSFER_NO_RESPONSE("E120010", "반품 처리 중 오류가 발생했습니다.(E120010)"),
	RETURNS_FAILED_BANK_TRANSFER_GENERATE_INQUIRY_CODE("E120011", "반품 처리 중 오류가 발생했습니다.(E120011)"),
	RETURNS_FAILED_UPDATE_BANK_TRANSFER_INQUIRY_CODE("E120012", "반품 처리 중 오류가 발생했습니다.(E120012)"),
	RETURNS_FAILED_CANCEL_ACCEPT("E120013", "반품 승인 취소 중 오류가 발생했습니다."),
	INVENTORY_ALREADY_IN_RETURNS("E120014", "이미 반품 처리 중이거나 완료된 재고입니다."),
	MANUFACTURER_ALREADY_CANCELED_ORDER("E120015", "제조사에서 이미 취소한 주문 상품입니다."),
	RETURNS_EXIST_FOR_ORDER_ITEM("E120016", "이미 반품이 등록된 주문 상품은 취소할 수 없습니다."),

	// E13 : 재고
	INVENTORY_FAILED_CHANGE_STATUS("E130001", "재고 조정 중 오류가 발생했습니다."),
	INVENTORY_ALREADY_TRANSFERRED("E130002", "타센터로 이동 완료된 재고입니다."),
	INVENTORY_TRANSFER_INVALID_STATUS("E130003", "판매 가능 상태의 재고만 이동할 수 있습니다."),
	INVENTORY_TRANSFER_INVALID_FRANCHISE("E130004", "이동할 센터가 올바르지 않습니다."),
	INVENTORY_TRANSFER_LINKED("E130005", "판매·체험에 연결된 재고는 이동할 수 없습니다."),
	INVENTORY_TRANSFER_EMPTY("E130006", "이동할 재고를 선택해주세요."),

	// E14 : 예약
	RESERVE_FAILED_INSERT("E140001", "예약 등록 중 오류가 발생했습니다."),
	RESERVE_FAILED_UPDATE("E140002", "예약 수정 중 오류가 발생했습니다."),
	RESERVE_FAILED_STATUS_CONFIRM("E140003", "방문 확인 표시 중 오류가 발생했습니다."),
	RESERVE_FAILED_STATUS_NO_SHOW("E140004", "방문 안함 표시 중 오류가 발생했습니다."),
	RESERVE_FAILED_STATUS_CANCEL("E140005", "예약 취소 중 오류가 발생했습니다."),
	RESERVE_FAILED_ALREADY_RESERVED("E140006", "선택한 시간에 예약 건이 존재합니다."),

	// E15 : 수리
	REPAIR_FAILED_INSERT("E150001", "수리 등록 중 오류가 발생했습니다."),
	REPAIR_FAILED_UPDATE("E150002", "수리 수정 중 오류가 발생했습니다."),
	REPAIR_FAILED_REFUND("E150003", "수리 취소 중 오류가 발생했습니다."),
	REPAIR_FAILED_REFUND_BY_NOT_CANCELED_PAYMENT("E150004", "결제 취소가 되지 않은 건이 있어 수리 취소할 수 없습니다."),
	REPAIR_FAILED_UPDATE_DELIVER_SIGNATURE("E150005", "수리 인도 완료 처리 중 오류가 발생했습니다."),
	REPAIR_FAILED_UPDATE_DELIVER_SIGNATURE_CANCEL("E150006", "수리 인도 완료 취소 중 오류가 발생했습니다."),
	REPAIR_FAILED_PRINT_DELIVER("E150007", "인도완료증 출력 중 오류가 발생했습니다."),
	REPAIR_FAILED_PRINT_DELIVER_BY_CHANGE_DELIVER_STATUS("E150008", "인도완료증 출력 중 오류가 발생했습니다."),
	REPAIR_FAILED_SEARCH_DETAIL("E150009", "수리 정보 조회 중 오류가 발생했습니다."),
	REPAIR_FAILED_UPDATE_RECEIPT_SIGNATURE("E150010", "수리 접수 처리 중 오류가 발생했습니다."),
	REPAIR_FAILED_UPDATE_RECEIPT_SIGNATURE_CANCEL("E150011", "수리 접수 취소 중 오류가 발생했습니다."),
	REPAIR_FAILED_PRINT_RECEIPT("E150012", "수리접수증 출력 중 오류가 발생했습니다."),
	REPAIR_FAILED_PRINT_RECEIPT_BY_CHANGE_DELIVER_STATUS("E150013", "수리접수증 출력 중 오류가 발생했습니다."),
	REPAIR_CUSTOMER_HEARING_AID_NOT_FOUND("E150014", "고객 보유 보청기 정보를 찾을 수 없습니다."),

	// E16 : 대시보드
	DASHBOARD_CALL_HISTORY_NOT_FOUND("E160001", "통화 기록 정보가 존재하지 않습니다."),
	DASHBOARD_CALL_HISTORY_FAILED_INSERT("E160002", "통화 기록 등록 중 오류가 발생했습니다."),
	DASHBOARD_CALL_HISTORY_MISSING_ID("E160003", "통화 기록 ID와 전화번호 중 하나는 필수 입력값 입니다."),
	DASHBOARD_CALL_HISTORY_CUSTOMER_PHONE_NUMBER_FAILED_INSERT("E160004",
			"통화 기록 정보와 고객 번호 정보 연결 중 오류가 발생했습니다."),
	DASHBOARD_CALL_HISTORY_CUSTOMER_NOT_FOUND("E160005", "DB에 해당 ID의 통화 기록이 존재하지 않습니다."),
	DASHBOARD_CALL_HISTORY_CUSTOMER_FAILED_UPDATE("E160006", "통화 기록 수정 중 오류가 발생했습니다."),
	DASHBOARD_CALL_HISTORY_CUSTOMER_FAILED_DELETE("E160007", "통화 기록 삭제 중 오류가 발생했습니다."),
	DASHBOARD_CALL_HISTORY_CONNECT_FAILED("E160008", "통화 기록과 고객 전화번호 정보 연결 중 오류가 발생했습니다."),

	// E17 : 체험
	EXPERIENCE_FAILED_INSERT("E170001", "체험 등록 중 오류가 발생했습니다."),
	EXPERIENCE_FAILED_UPDATE("E170002", "체험 수정 중 오류가 발생했습니다."),
	EXPERIENCE_FAILED_REFUND("E170003", "체험 취소 중 오류가 발생했습니다."),
	EXPERIENCE_FAILED_REFUND_BY_NOT_CANCELED_PAYMENT("E170004", "결제 취소가 되지 않은 건이 있어 체험 취소할 수 없습니다."),
	EXPERIENCE_FAILED_RETRIEVE("E170005", "체험 상품 회수 처리 중 오류가 발생했습니다."),
	EXPERIENCE_FAILED_RETRIEVE_CANCEL("E170006", "체험 상품 회수 취소 중 오류가 발생했습니다."),
	EXPERIENCE_PAYMENT_ALREADY_COMPLETED("E170007", "이미 전액 결제가 완료되었습니다."),
	EXPERIENCE_PAYMENT_INVALID_AMOUNT("E170008", "잘못된 결제 금액입니다."),
	EXPERIENCE_PAYMENT_AMOUNT_EXCEEDS_UNPAID("E170009", "결제 금액이 미수금을 초과합니다."),
	EXPERIENCE_SALE_AMOUNT_REQUIRED("E170010", "2차 결제 시 판매 금액을 입력해주세요."),
	EXPERIENCE_SALE_AMOUNT_TOO_LOW("E170011", "판매 금액은 보증금보다 커야 합니다."),
	EXPERIENCE_DEPOSIT_MUST_FULL_PAYMENT("E170012", "보증금은 1회 완납만 가능합니다."),
	EXPERIENCE_FAILED_UPDATE_DELIVER_SIGNATURE("E170013", "체험 인도 완료 처리 중 오류가 발생했습니다."),
	EXPERIENCE_FAILED_UPDATE_DELIVER_SIGNATURE_CANCEL("E170014", "체험 인도 완료 취소 중 오류가 발생했습니다."),
	EXPERIENCE_FAILED_PRINT_DELIVER("E170015", "인도완료증 출력 중 오류가 발생했습니다."),
	EXPERIENCE_FAILED_PRINT_DELIVER_BY_CHANGE_DELIVER_STATUS("E170016", "인도완료증 출력 중 오류가 발생했습니다."),
	EXPERIENCE_SALE_PRICE_NOT_SET("E170017", "판매 완료 전 아이템별 판매가를 입력해주세요."),
	EXPERIENCE_SALE_PRICE_BELOW_PAID_TOTAL(
			"E170018",
			"품목 판매가 합계는 이미 결제된 금액보다 작을 수 없습니다."),
	EXPERIENCE_TAX_AMOUNT_BELOW_PAID_TOTAL(
			"E170020",
			"이미 결제된 과세/영세 금액보다 줄어들 수 없습니다. 품목을 확인해주세요."),
	EXPERIENCE_FAILED_PRINT_ACCEPTANCE("E170019", "T 동의정보 출력 중 오류가 발생했습니다."),
	EXPERIENCE_PRESALE_ITEM_CANCELED("E170021", "취소된 체험 선결제 품목은 주문에 넣을 수 없습니다."),
	EXPERIENCE_PRESALE_ITEM_NOT_FOUND("E170022", "체험 선결제 품목 정보를 찾을 수 없습니다."),
	EXPERIENCE_PRESALE_ITEM_SIDE_MISMATCH("E170023", "체험 선결제 품목의 방향과 일치하지 않습니다."),
	EXPERIENCE_PRESALE_ITEM_QUANTITY_INVALID("E170024", "체험 선결제 품목의 수량은 1개만 가능합니다."),
	EXPERIENCE_PRESALE_ORDER_DOCUMENT_CUSTOMER_NAME_REQUIRED("E170025",
			"체험 선결제 상품의 주문서에는 고객명이 필수입니다."),
	EXPERIENCE_PRESALE_SALE_AND_EXPERIENCE_BOTH("E170026",
			"한 주문 품목에 판매·체험 선결제를 동시에 연결할 수 없습니다."),

	// E18 : 청구서 관리
	NOT_FOUND_HQ_INVOICE("E180002", "청구서를 찾을 수 없습니다."),
	HQ_TAX_INVOICE_ISSUE_FAILED("E180003", "세금계산서 발행에 실패했습니다."),
	INVALID_FRANCHISE_INFO("E180004", "가맹점은 변경 될 수 없습니다."),
	HQ_TAX_INVOICE_CANCEL_FAILED("E180005", "세금계산서 발행 취소에 실패했습니다."),
	NO_BAROBILL_FRANCHISE("E180006", "바로빌 정보가 없는 가맹점이 있어 세금계산서 발행에 실패했습니다."),
	FAILED_UPDATE_PAY_AVAILABLE_FLAG("E180007", "본부 확인 처리 중 오류가 발생했습니다."),

	// E19 : 의료보험 급여
	INSURANCE_FAILED_GENERATE_DOCUMENT("E190001", "보조기기 급여 파일 생성 중 오류가 발생했습니다."),
	INSURANCE_FAULT_GENERATE_FILE_TYPE("E190002", "보조기기 급여 파일 생성 타입이 잘못되었습니다."),
	INSURANCE_FAULT_FILE_TYPE("E190003", "보조기기 급여 파일 타입이 잘못되었습니다."),
	INSURANCE_FAULT_SIGN_TYPE("E190004", "보조기기 급여 파일 서명 타입이 잘못되었습니다."),
	INSURANCE_PAYMENT_CLAIM_FAILED_UPDATE("E190005", "보조기기 급여 지급청구서 내용 수정 중 오류가 발생했습니다."),
	INSURANCE_PAYMENT_CLAIM_NOT_FOUND("E190006", "보조기기 급여 지급청구서 정보가 존재하지 않습니다."),
	INSURANCE_STANDARD_CONTRACT_FAILED_UPDATE("E190007", "보조기기 급여 표준계약서 내용 수정 중 오류가 발생했습니다."),
	INSURANCE_STANDARD_CONTRACT_NOT_FOUND("E190008", "표준계약서 정보가 존재하지 않습니다."),
	INSURANCE_AUTHORIZATION_NOT_FOUND("E190009", "보조기기 급여 위임장 정보가 존재하지 않습니다."),
	INSURANCE_SUITABLE_MANAGEMENT_CLAIM_NOT_FOUND("E190010", "적합관리급여청구서 1차 정보가 존재하지 않습니다."),
	INSURANCE_SUITABLE_MANAGEMENT_CLAIM_FAILED_UPDATE("E190011", "적합관리급여청구서 1차 내용 수정 중 오류가 발생했습니다."),
	INSURANCE_SUITABLE_MANAGEMENT_CLAIM_SECOND_NOT_FOUND("E190012", "적합관리급여청구서 정보가 2차 존재하지 않습니다."),
	INSURANCE_SUITABLE_MANAGEMENT_CLAIM_SECOND_FAILED_UPDATE("E190013",
			"적합관리급여청구서 2차 내용 수정 중 오류가 발생했습니다."),
	INSURANCE_SUITABLE_MANAGEMENT_CLAIM_THIRD_NOT_FOUND("E190014", "적합관리급여청구서 3차 정보가 존재하지 않습니다."),
	INSURANCE_SUITABLE_MANAGEMENT_CLAIM_THIRD_FAILED_UPDATE("E190015",
			"적합관리급여청구서 3차 내용 수정 중 오류가 발생했습니다."),
	INSURANCE_SUITABLE_MANAGEMENT_CLAIM_FOURTH_NOT_FOUND("E190016", "적합관리급여청구서 4차 정보가 존재하지 않습니다."),
	INSURANCE_SUITABLE_MANAGEMENT_CLAIM_FOURTH_FAILED_UPDATE("E190017",
			"적합관리급여청구서 4차 내용 수정 중 오류가 발생했습니다."),
	INSURANCE_SUITABLE_MANAGEMENT_CLAIM_FAULT_DEGREE("E190018", "적합관리급여청구서 차수가 잘못되었습니다."),
	NOT_FOUND_INSURANCE_DOCUMENT("E190019", "보험 문서를 찾을 수 없습니다."),
	ALL_ORDERS_COMPLETED("E190020", "모든 적합관리 차수가 완료되었습니다."),
	NOT_ELIGIBLE_YET("E190021", "아직 전송 가능 시기가 아닙니다."),
	NOT_FOUND_SALE_DATE("E190022", "판매일 정보를 찾을 수 없습니다."),

	// E20 : 본부처리내역
	MISSING_FRANCHISE_ID("E200001", "본부 처리내역 등록 중 가맹점 ID(franchiseId)가 존재하지 않습니다."),
	MISSING_CHARGE_ID("E200002", "본부 처리내역 등록 중  담당자 ID(chargeId)가 존재하지 않습니다."),
	MISSING_TYPE_PK("E200003", "본부 처리내역 등록 중 처리대상 PK(typePk)가 존재하지 않습니다."),

	// E21 : 청구서/명세서 조회
	DUPLICATE_INVOICE_STATEMENT("E210001", "이미 해당 월 청구서가 존재합니다."),
	INVALID_TRADE_STATEMENT_STATE("E210002", "원본 월이 미발행이므로 조정 라인 대신 원본을 직접 수정하세요."),
	EXIST_TRADE_STATEMENT("E210003", "이미 발행된 명세서입니다."),
	NOT_FOUND_TRADE_STATEMENT("E210004", "해당 명세서 정보를 찾을수가없습니다."),
	ALREADY_ISSUED_MONTH("E210005", "세금계산서가 발행된 월에 대해서는 내역을 추가할 수 없습니다."),
	CANNOT_FOUND_UNISSUED_MONTH("E210006", "미발행 월을 찾을 수 없습니다."),
	ERROR_OCCURRED_INVOICE_STATEMENT("E210007", "청구서 발행 중 오류가 발생했습니다."),

	// E22 : 알림
	ALERT_FAILED_UPDATE_READ("E220001", "알림 읽음 처리 중 오류가 발생했습니다."),
	ALERT_FAILED_DELETE("E220002", "알림 삭제 중 오류가 발생했습니다."),
	ALERT_FAILED_UPDATE_SHOW("E220003", "알림 조회 중 오류가 발생했습니다."),
	ALERT_FAILED_CREATE("E220004", "알림 등록 중 오류가 발생했습니다."),

	// E23 : 메모
	MEMO_NO_DATE("E230001", "날짜는 필수 값입니다."),

	// E24 : 신규 통계(7차)
	NOT_FOUND_NEW_STATISTICS("E240001", "조회된 통계 정보가 없습니다."),
	NOT_FOUND_NEW_STATISTICS_CHANNEL("E240002", "조회된 채널 정보가 없습니다."),
	NOT_FOUND_NEW_STATISTICS_PLATFORM("E240003", "조회된 플랫폼 정보가 없습니다."),
	DUPLICATE_NEW_STATISTICS("E240004", "이미 해당 연월에 입력된 데이터가 있습니다."),

	// E25 : EMA 관리자
	EMA_QUESTION_NOT_FOUND("E250001", "EMA 질문을 찾을 수 없습니다."),
	EMA_QUESTION_CODE_DUPLICATE("E250002", "이미 존재하는 질문 코드입니다."),
	EMA_QUESTION_DEACTIVATE_START("E250003", "시작 질문은 해제할 수 없습니다. 다른 질문을 시작 질문으로 설정해야 합니다."),
	EMA_QUESTION_DEACTIVATE_REFERENCED("E250004", "분기 규칙에서 참조되는 질문은 비활성화할 수 없습니다."),
	EMA_QUESTION_INACTIVE_CANNOT_START("E250005", "비활성화된 질문을 시작 질문으로 설정할 수 없습니다."),
		EMA_QUESTION_ITEM_NOT_FOUND("E250006", "EMA 문항을 찾을 수 없습니다."),
		EMA_QUESTION_ITEM_DEACTIVATE_REFERENCED("E250007", "분기 조건에서 참조되는 문항은 비활성화할 수 없습니다."),

		// EMA 분기 규칙
		EMA_BRANCH_RULE_NOT_FOUND("E250008", "EMA 분기 규칙을 찾을 수 없습니다."),
		EMA_BRANCH_RULE_DEFAULT_EXISTS("E250009", "해당 질문에 이미 기본 규칙이 설정되어 있습니다."),
		EMA_BRANCH_RULE_CONDITION_TYPE_INVALID("E250010", "조건 타입은 ANY 또는 ALL이어야 합니다."),
		EMA_BRANCH_RULE_PRIORITY_INVALID("E250011", "우선순위는 1 이상이어야 합니다."),
		EMA_BRANCH_RULE_CONDITION_ITEMS_REQUIRED("E250012", "비기본 규칙은 최소 1개 이상의 조건 문항이 필요합니다."),
			EMA_BRANCH_RULE_SELF_REF("E250017", "이동할 질문은 현재 질문과 다른 질문이어야 합니다."),

		// EMA 적립금 관리
		POINT_SETTING_NOT_FOUND("E250013", "적립금 정책을 찾을 수 없습니다."),
		// EMA 월간 리포트 설정
		STAT_CONFIG_NOT_FOUND("E250014", "통계 설정을 찾을 수 없습니다."),
		STAT_CONFIG_TARGET_REQUIRED_FOR_AVG("E250015", "AVG 타입은 척도 질문이 필수입니다."),
		STAT_CONFIG_SAME_QUESTION_NOT_ALLOWED("E250016", "기준 질문과 척도 질문이 동일할 수 없습니다."),

	// E94 : 팩스 적합차수 관리
	INVALID_FITTING_ORDER("E940001", "적합차수는 1차부터 4차까지만 가능합니다."),
	DUPLICATE_FAX_TRANSMISSION("E940002", "해당 차수의 팩스가 이미 전송되었습니다."),
	NOT_YET_ELIGIBLE("E940003", "아직 해당 차수의 팩스를 전송할 수 없습니다."),
	NOT_FOUND_PURCHASE_INFO("E940004", "구매 정보를 찾을 수 없습니다."),
	PREVIOUS_ORDER_NOT_FOUND("E940005", "이전 차수의 전송 기록을 찾을 수 없습니다."),
	NOT_FOUND_FAX_LOG("E940006", "팩스 전송 기록을 찾을 수 없습니다."),
	NOT_FOUND_INSURANCE_ACCESSORY("E940007", "보조기기 급여 정보를 찾을 수 없습니다."),
	FAX_TRANSIT_ERROR("E940008", "팩스 전송 오류"),
	SENDER_FAX_NUMBER_FORMAT_ERROR("E940009", "발신자 팩스 번호 에러"),
	RECEIVER_FAX_NUMBER_FORMAT_ERROR("E940010", "수신자 팩스 번호 에러"),
	FAX_SENDING("E940011", "팩스 전송중"),

	// E95 : 신한은행
	BANK_FAILED_GET_ACCESS_TOKEN_GENERATE_BODY("E950001", "거래 도중 오류가 발생했습니다.(E950001)"),
	BANK_FAILED_GET_ACCESS_TOKEN_NO_RESPONSE("E950002", "거래 도중 오류가 발생했습니다.(E950002)"),
	BANK_FAILED_GET_ACCESS_TOKEN_NO_ACCESS_TOKEN("E950003", "거래 도중 오류가 발생했습니다.(E950003)"),
	BANK_FAILED_HASHING("E950004", "거래 도중 오류가 발생했습니다.(E950004)"),
	BANK_FAILED_GET_IP("E950005", "거래 도중 오류가 발생했습니다.(E950005)"),
	BANK_FAILED_TRANSFER_GENERATE_BODY("E950006", "거래 도중 오류가 발생했습니다.(E950006)"),
	BANK_FAILED_TRANSFER_NO_RESPONSE("E950007", "거래 도중 오류가 발생했습니다.(E950007)"),
	BANK_FAILED_TRANSFER_INQUIRY_GENERATE_BODY("E950008", "거래 도중 오류가 발생했습니다.(E950008)"),
	BANK_FAILED_TRANSFER_INQUIRY_NO_RESPONSE("E950009", "거래 도중 오류가 발생했습니다.(E950009)"),
	BANK_FAILED_ENROLLMENT_GENERATE_BODY("E950010", "거래 도중 오류가 발생했습니다.(E950010)"),
	BANK_FAILED_ENROLLMENT_NO_RESPONSE("E950011", "거래 도중 오류가 발생했습니다.(E950011)"),
	BANK_FAILED_NO_REFUND_ACCOUNT("E950012", "가맹점 환불 계좌 정보가 없습니다."),
	BANK_FAILED_FORBID_ROLE("E950013", "거래 도중 오류가 발생했습니다.(E950013)"),
	BANK_FAILED_DEPOSIT_UPDATE_FAILED_WHILE_REFUND("E950014", "거래 도중 오류가 발생했습니다.(E950014)"),
	BANK_FAILED_DEPOSIT_UPDATE_FAILED_WHILE_REFUND2("E950015", "거래 도중 오류가 발생했습니다. 에러 코드와 함께 관리자에게 "
			+ "문의해주십시오.(E950015)"),
	BANK_FAILED_NO_TRANSFER_AMOUNT("E950016", "출금 금액을 입력해주세요."),
	BANK_FAILED_CUSTOM_ERROR("E950099", "미사용 에러(E950099 에러코드 선점되어있음을 기록하기 위한 에러)"),

	// E96 : 카드 단말기
	// 0 : 타임아웃
	NICE_VAN_FAILED_BY_TIMEOUT("E960001", "결제 중 오류가 발생했습니다.(E960001)"),
	// -1 : 포트 오픈 실패
	NICE_VAN_FAILED_BY_PORT_OPEN_FAILED("E960002", "결제 중 오류가 발생했습니다.(E960002)"),
	// -2 : 포트 이미 오픈된 상태
	NICE_VAN_FAILED_BY_PORT_ALREADY_OPEN("E960003", "결제 중 오류가 발생했습니다.(E960003)"),
	// -3 : ACK 수신 실패 (단말기 연결 실패)
	NICE_VAN_FAILED_BY_RECEIVE_ACK_FAILED("E960004", "결제 중 오류가 발생했습니다.(E960004)"),
	// -4 : LRC오류 OR 종료버튼
	NICE_VAN_FAILED_BY_LRC_ERROR_OR_CANCEL("E960005", "결제 요청이 만료되었거나 단말기에서 취소했습니다.(E960005)"),
	// -14 : 요청 전문 데이터 오류
	NICE_VAN_FAILED_BY_NOT_PCAT_TYPE("E960006", "결제 중 오류가 발생했습니다.(E960006)"),
	// -99 : GET 사용 불가 상태
	NICE_VAN_FAILED_BY_GET_METHOD_DISABLED("E960007", "결제 중 오류가 발생했습니다.(E960007)"),
	// -100 : 수신된 데이터 길이 부족
	NICE_VAN_FAILED_BY_INVALID_RECEIVE_DATA("E960008", "결제 중 오류가 발생했습니다.(E960008)"),
	// 통신 과정에서 오류
	NICE_VAN_FAILED_BY_WEB_CLIENT_ERROR("E960009", "결제 중 오류가 발생했습니다.(E960009)"),
	// 알수 없는 오류
	NICE_VAN_FAILED_BY_UNKNOWN_ERROR("E960010", "결제 중 오류가 발생했습니다.(E960010)"),

	NICE_VAN_FAILED_CANCEL_BY_TIMEOUT("E960011", "결제 취소 중 오류가 발생했습니다.(E960011)"),
	NICE_VAN_FAILED_CANCEL_BY_PORT_OPEN_FAILED("E960012", "결제 취소 중 오류가 발생했습니다.(E960012)"),
	NICE_VAN_FAILED_CANCEL_BY_PORT_ALREADY_OPEN("E960013", "결제 취소 중 오류가 발생했습니다.(E960013)"),
	NICE_VAN_FAILED_CANCEL_BY_RECEIVE_ACK_FAILED("E960014", "결제 취소 중 오류가 발생했습니다.(E960014)"),
	NICE_VAN_FAILED_CANCEL_BY_LRC_ERROR_OR_CANCEL("E960015",
			"결제 취소 요청이 만료되었거나 단말기에서 취소했습니다.(E960015)"),
	NICE_VAN_FAILED_CANCEL_BY_NOT_PCAT_TYPE("E960016", "결제 취소 중 오류가 발생했습니다.(E960016)"),
	NICE_VAN_FAILED_CANCEL_BY_GET_METHOD_DISABLED("E960017", "결제 취소 중 오류가 발생했습니다.(E960017)"),
	NICE_VAN_FAILED_CANCEL_BY_INVALID_RECEIVE_DATA("E960018", "결제 취소 중 오류가 발생했습니다.(E960018)"),
	NICE_VAN_FAILED_CANCEL_BY_WEB_CLIENT_ERROR("E960019", "결제 취소 중 오류가 발생했습니다.(E960019)"),
	NICE_VAN_FAILED_CANCEL_BY_UNKNOWN_ERROR("E960020", "결제 취소 중 오류가 발생했습니다.(E960020)"),

	// E97 : KG 이니시스
	FAILED_USING_INICIS_MODULE("E970001", "이니시스 모듈 라이브러리의 코드를 사용하는 데 오류가 발생했습니다."),
	FAILED_INICIS_PAYMENT_API_RESPONSE("E970002", "kg 이니시스로 결제요청 API의 응답을 받는 데 오류가 발생했습니다."),
	FAILED_INICIS_APPROVE_API_REQUEST("E970003", "kg 이니시스로 승인요청 API의 응답을 보내는 데 오류가 발생했습니다."),
	FAILED_INICIS_APPROVE_API_RESPONSE("E970004", "kg 이니시스로 승인요청 API의 응답을 받는 데 오류가 발생했습니다."),
	FAILED_INICIS_VOID_API_REQUEST("E970005", "kg 이니시스로 망 취소 처리 요청 API의 응답을 보내는 데 오류가 발생했습니다."),
	FAILED_INICIS_VOID_API_RESPONSE("E970006", "kg 이니시스로 망 취소 처리 요청 API의 응답을 받는 데 오류가 발생했습니다."),
	FAILED_INICIS_CANCEL_API_REQUEST("E970007", "kg 이니시스로 망 취소 처리 요청 API의 응답을 받는 데 오류가 발생했습니다."),
	FAILED_INICIS_CANCEL_API_RESPONSE("E970007", "kg 이니시스로 망 취소 처리 요청 API의 응답을 받는 데 오류가 발생했습니다."),

	// E98 : 알리고
	SMS_INVALID_ALIGO_API_OBJECT("E980001", "알리고 API에 부합하는 객체가 아닙니다."),
	SMS_ALIGO_API_FAILED("E980002", "실패했습니다."),
	SMS_HANDLE_MULTIPARTFILE_FAILED_IN_ALIGO("E980003", "파일 전송 처리 도중 오류가 발생했습니다."),
	SMS_NO_SCHEDULED_FORM("E980004", "예약 문구가 없습니다."),
	SMS_FAILED_EDIT_FORM("E980005", "예약 문구 편집 중 오류가 발생했습니다."),
	SMS_REQUIRED_SCHEDULED_FORM("E980006", "예약 문구 설정 후 발송 가능합니다."),
	SMS_NO_PHONE_NUMBER("E980007", "문자를 전송할 전화번호가 없습니다. 수신할 연락처 등록 후 다시 시도해주세요."),
	SMS_FAILED_TOGGLE_AUTO_SEND("E980008", "예약 문자 발송 활성화/비활성화 변경 중 오류가 발생했습니다."),
	NO_FRANCHISE_ALIGO_DATA("E980009", "해당 가맹점의 알리고 정보가 존재하지 않습니다."),
		KAKAO_MESSAGE_TEMPLATE_NOT_FOUND("E980010", "알림톡 템플릿을 찾을 수 없습니다."),
		KAKAO_MESSAGE_TEMPLATE_PARSE_FAILED("E980011", "알림톡 템플릿 XML 파싱에 실패했습니다."),
		KAKAO_TEMPLATE_CODE_NOT_MATCHED("E980012", "해당 가맹점/SMS 타입에 매칭된 카카오 템플릿 코드가 없습니다."),
		BRAND_MESSAGE_API_FAILED("E980013", "브랜드 메시지 API 호출에 실패했습니다."),
		BRAND_TEMPLATE_CREATE_FAILED("E980014", "브랜드 메시지 템플릿 생성에 실패했습니다."),
		BRAND_TEMPLATE_NOT_FOUND("E980015", "브랜드 메시지 템플릿을 찾을 수 없습니다."),

	//	E99 : 바로빌 Exception
	BAROBILL_EXCEPTION("E990001", "바로빌 연동 중 오류가 발생했습니다."),
	NOT_FOUND_BAROBILL_INFO("E990002", "해당 가맹점의 바로빌 연동 정보가 존재하지 않습니다."),
	TAX_INVOICE_MGTKEY_MISSING("E990002", "관리번호 정보가 존재하지 않습니다.");


	private final String code;
	private final String message;
}
