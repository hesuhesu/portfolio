package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class OrdersItemDocument {

	@Schema(description = "공통 / 주문서 ID")
	private Long ordersItemDocumentId;

	@Schema(description = "공통 / 주문 상품 ID")
	private Long ordersItemId;

	@Schema(description = "공통 / 주문 상품 분류 : 귀고리형 , 귀속형, 이어몰드형 등등이고 귀속형과 이어몰드형만 주문서 있음")
	private String orderType;

	@Schema(description = "공통 / 주문서 작성일")
	private String orderDate;

	@Schema(description = "공통(?) / 보조금 신청 여부")
	private String isAssistanceApplied;

	@Schema(description = "공통 / 출고요청 일자")
	private String deliveryRequestDate;

	@Schema(description = "공통 / 주문업체명")
	private String orderCompanyName;

	@Schema(description = "공통 / 주문업체 연락처")
	private String orderCompanyContact;

	@Schema(description = "공통 / 고객명")
	private String customerName;

	@Schema(description = "공통 / 고객 생년월일")
	private String customerBirthdate;

	@Schema(description = "공통(?) / 보청기 착용 경험 여부 : 유/무")
	private String hasHearingAidExperience;

	@Schema(description = "공통 / 우측 125 청력")
	private String htr125;

	@Schema(description = "공통 / 좌측 125 청력")
	private String htl125;

	@Schema(description = "공통 / 우측 250 청력")
	private String htr250;

	@Schema(description = "공통 / 좌측 250 청력")
	private String htl250;

	@Schema(description = "공통 / 우측 500 청력")
	private String htr500;

	@Schema(description = "공통 / 좌측 500 청력")
	private String htl500;

	@Schema(description = "공통 / 우측 1K 청력")
	private String htr1000;

	@Schema(description = "공통 / 좌측 1K 청력")
	private String htl1000;

	@Schema(description = "공통 / 우측 1.5K 청력")
	private String htr1500;

	@Schema(description = "공통 / 좌측 1.5K 청력")
	private String htl1500;

	@Schema(description = "공통 / 우측 2K 청력")
	private String htr2000;

	@Schema(description = "공통 / 좌측 2K 청력")
	private String htl2000;

	@Schema(description = "공통 / 우측 3K 청력")
	private String htr3000;

	@Schema(description = "공통 / 좌측 3K 청력")
	private String htl3000;

	@Schema(description = "공통 / 우측 4K 청력")
	private String htr4000;

	@Schema(description = "공통 / 좌측 4K 청력")
	private String htl4000;

	@Schema(description = "공통 / 우측 6K 청력")
	private String htr6000;

	@Schema(description = "공통 / 좌측 6K 청력")
	private String htl6000;

	@Schema(description = "공통 / 우측 8K 청력")
	private String htr8000;

	@Schema(description = "공통 / 좌측 8K 청력")
	private String htl8000;

	@Schema(description = "귀속형 / 우측 제품명")
	private String productNameRight;

	@Schema(description = "귀속형 / 좌측 제품명")
	private String productNameLeft;

	@Schema(description = "귀속형 / 쉘 타입")
	private String shellType;

	@Schema(description = "귀속형 / 우측 배터리")
	private String batteryRight;

	@Schema(description = "귀속형 / 좌측 배터리")
	private String batteryLeft;

	@Schema(description = "귀속형 / 배터리 출력(이득)")
	private String batteryOutput;

	@Schema(description = "귀속형 / 우측 Vent")
	private String ventRight;

	@Schema(description = "귀속형 / 좌측 Vent")
	private String ventLeft;

	@Schema(description = "귀속형 / 벤트 제조사 권장 체크 여부, Y / N")
	private String isVentManufacturerRecommended;

	@Schema(description = "귀속형 / Vent 길이")
	private String ventLength;

	@Schema(description = "귀속형 / 쉘 색상")
	private String shellColor;

	@Schema(description = "귀속형 / 면판 색상")
	private String faceplateColor;

	@Schema(description = "귀속형 / 손잡이")
	private String handleType;

	@Schema(description = "귀속형 / 옵션선택")
	private String optionChoice;

	@Schema(description = "귀속형 / 왁스 가드")
	private String waxGuard;

	@Schema(description = "귀속형 / 액세서리")
	private String accessories;

	@Schema(description = "공통 / 배송 방법")
	private String deliveryMethod;

	@Schema(description = "공통 / 기타 요청 사항")
	private String additionalRequests;

	@Schema(description = "공통 / 주문 첨부 파일 ID")
	private Long orderAttachmentFileId;

	@Schema(description = "이어몰드형 / RIC 쉘 형태 1(위)")
	private String ricShellType1;

	@Schema(description = "이어몰드형 / RIC 쉘 형태 2(아래)")
	private String ricShellType2;

	@Schema(description = "이어몰드형 / RIC 커널 길이")
	private String ricKernelLength;

	@Schema(description = "이어몰드형 / RIC 코팅 종류")
	private String ricCoatingType;

	@Schema(description = "이어몰드형 / RIC 쉘 색상")
	private String ricShellColor;

	// 왼쪽 라벨 값. 기존 ric_receiver 컬럼을 그대로 사용한다.
	@Schema(description = "이어몰드형 / RIC 리시버 왼쪽", example = "MP")
	private String ricReceiver;

	// 오른쪽 라벨 값. ric_receiver_2 컬럼.
	@Schema(description = "이어몰드형 / RIC 리시버 오른쪽", example = "LP")
	private String ricReceiver2;

	@Schema(description = "이어몰드형 / RIC 왁스 귀지 방지")
	private String ricWaxGuard;

	@Schema(description = "이어몰드형 / BTE 쉘 형태 1(위)")
	private String bteShellType1;

	@Schema(description = "이어몰드형 / BTE 쉘 형태 2(위)")
	private String bteShellType2;

	@Schema(description = "이어몰드형 / BTE 커널 길이")
	private String bteKernelLength;

	@Schema(description = "이어몰드형 / BTE 튜브 종류")
	private String bteTubeType;

	@Schema(description = "이어몰드형 / 벤트 종류")
	private String ventType;

	@Schema(description = "이어몰드형 / 벤트 크기")
	private String ventSize;

	@Schema(description = "이어몰드형 / 좌측 벤트 정보")
	private String ventL;

	@Schema(description = "이어몰드형 / 우측 벤트 정보")
	private String ventR;

	@Schema(description = "이어몰드형 / 손잡이 길이")
	private String handleLength;

	@Schema(description = "이어몰드형 / 직접 요청 핸들 길이")
	private String directHandleLength;

	@Schema(description = "오픈형 / 색상", example = "red")
	private String openColor;

	@Schema(description = "오픈형 / 리시버 출력", example = "1")
	private String openReceiverOutput;

	@Schema(description = "오픈형 / 리시버 길이", example = "1")
	private String openReceiverLength;

	@Schema(description = "오픈형 / 리시버 방향", example = "")
	private String openReceiverDirection;

	@Schema(description = "오픈형 / 돔 종류", example = "")
	private String openShellType;

	@Schema(description = "오픈형 / 돔 크기", example = "10")
	private String openShellSize;

	@Schema(description = "오픈형 / 충전기 타입", example = "")
	private String openBatteryType;

	@Schema(description = "오픈형 / 이어몰드 제작", example = "")
	private String openBteType;

	@Schema(description = "생성 일시")
	private LocalDateTime createdAt;

	@Schema(description = "수정 일시")
	private LocalDateTime updatedAt;

	@Schema(description = "삭제 여부")
	private Boolean isDeleted;

	@Schema(description = "삭제 일시")
	private LocalDateTime deletedAt;

	@Schema(description = "주문 수량")
	private Integer quantity;
}
