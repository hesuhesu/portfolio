package com.hanahearing.orders.dto.res;

import com.hanahearing.domain.CommonFiles;
import com.hanahearing.domain.OrdersItemDocument;
import com.hanahearing.domain.OrdersItemDocumentFile;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class GetOrdersItemDocumentRes {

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

	// 왼쪽 라벨 값. 기존 ric_receiver 컬럼.
	@Schema(description = "이어몰드형 / RIC 리시버 왼쪽")
	private String ricReceiver;

	// 오른쪽 라벨 값. ric_receiver_2 컬럼.
	@Schema(description = "이어몰드형 / RIC 리시버 오른쪽")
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

	/*
	 * 오픈형
	 */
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

	@Schema(description = "주문 수량")
	private Integer quantity;

	@Schema(description = "파일 객체 정보")
	private CommonFiles commonFiles;

	@Schema(description = "Right 파일 객체 정보")
	private CommonFiles rightFiles;

	public static GetOrdersItemDocumentRes fromEntity(OrdersItemDocument ordersItemDocument,
			OrdersItemDocumentFile ordersItemDocumentFile,
			OrdersItemDocumentFile ordersItemDocumentRightFile) {
		GetOrdersItemDocumentResBuilder builder = GetOrdersItemDocumentRes.builder()
				.ordersItemDocumentId(ordersItemDocument.getOrdersItemDocumentId())
				.ordersItemId(ordersItemDocument.getOrdersItemId())
				.orderType(ordersItemDocument.getOrderType())
				.orderDate(ordersItemDocument.getOrderDate())
				.isAssistanceApplied(ordersItemDocument.getIsAssistanceApplied())
				.deliveryRequestDate(ordersItemDocument.getDeliveryRequestDate())
				.orderCompanyName(ordersItemDocument.getOrderCompanyName())
				.orderCompanyContact(ordersItemDocument.getOrderCompanyContact())
				.customerName(ordersItemDocument.getCustomerName())
				.customerBirthdate(ordersItemDocument.getCustomerBirthdate())
				.hasHearingAidExperience(ordersItemDocument.getHasHearingAidExperience())
				.htr125(ordersItemDocument.getHtr125())
				.htl125(ordersItemDocument.getHtl125())
				.htr250(ordersItemDocument.getHtr250())
				.htl250(ordersItemDocument.getHtl250())
				.htr500(ordersItemDocument.getHtr500())
				.htl500(ordersItemDocument.getHtl500())
				.htr1000(ordersItemDocument.getHtr1000())
				.htl1000(ordersItemDocument.getHtl1000())
				.htr1500(ordersItemDocument.getHtr1500())
				.htl1500(ordersItemDocument.getHtl1500())
				.htr2000(ordersItemDocument.getHtr2000())
				.htl2000(ordersItemDocument.getHtl2000())
				.htr3000(ordersItemDocument.getHtr3000())
				.htl3000(ordersItemDocument.getHtl3000())
				.htr4000(ordersItemDocument.getHtr4000())
				.htl4000(ordersItemDocument.getHtl4000())
				.htr6000(ordersItemDocument.getHtr6000())
				.htl6000(ordersItemDocument.getHtl6000())
				.htr8000(ordersItemDocument.getHtr8000())
				.htl8000(ordersItemDocument.getHtl8000())
				.deliveryMethod(ordersItemDocument.getDeliveryMethod())
				.additionalRequests(ordersItemDocument.getAdditionalRequests())
				.orderAttachmentFileId(ordersItemDocument.getOrderAttachmentFileId())
				.quantity(ordersItemDocument.getQuantity());

		if (ordersItemDocumentFile != null) {
			builder.commonFiles(
					new CommonFiles(ordersItemDocumentFile.getFileKey(), ordersItemDocumentFile.getFileUrl(),
							ordersItemDocumentFile.getFileOrgname()));
		}

		if (ordersItemDocumentRightFile != null) {
			builder.rightFiles(new CommonFiles(ordersItemDocumentRightFile.getFileKey(),
					ordersItemDocumentRightFile.getFileUrl(), ordersItemDocumentRightFile.getFileOrgname()));
		}

		if ("B".equals(ordersItemDocument.getOrderType()) || "귓속형".equals(
				ordersItemDocument.getOrderType())) {
			builder.productNameRight(ordersItemDocument.getProductNameRight())
					.productNameLeft(ordersItemDocument.getProductNameLeft())
					.shellType(ordersItemDocument.getShellType())
					.batteryRight(ordersItemDocument.getBatteryRight())
					.batteryLeft(ordersItemDocument.getBatteryLeft())
					.batteryOutput(ordersItemDocument.getBatteryOutput())
					.ventRight(ordersItemDocument.getVentRight())
					.ventLeft(ordersItemDocument.getVentLeft())
					.isVentManufacturerRecommended(ordersItemDocument.getIsVentManufacturerRecommended())
					.ventLength(ordersItemDocument.getVentLength())
					.shellColor(ordersItemDocument.getShellColor())
					.faceplateColor(ordersItemDocument.getFaceplateColor())
					.handleType(ordersItemDocument.getHandleType())
					.optionChoice(ordersItemDocument.getOptionChoice())
					.waxGuard(ordersItemDocument.getWaxGuard())
					.accessories(ordersItemDocument.getAccessories());
		} else if ("이어몰드".equals(ordersItemDocument.getOrderType())) {
			builder.ricShellType1(ordersItemDocument.getRicShellType1())
					.ricShellType2(ordersItemDocument.getRicShellType2())
					.ricKernelLength(ordersItemDocument.getRicKernelLength())
					.ricCoatingType(ordersItemDocument.getRicCoatingType())
					.ricShellColor(ordersItemDocument.getRicShellColor())
					// 왼쪽은 ricReceiver, 오른쪽은 ricReceiver2 만 내려준다.
					.ricReceiver(ordersItemDocument.getRicReceiver())
					.ricReceiver2(ordersItemDocument.getRicReceiver2())
					.ricWaxGuard(ordersItemDocument.getRicWaxGuard())
					.bteShellType1(ordersItemDocument.getBteShellType1())
					.bteShellType2(ordersItemDocument.getBteShellType2())
					.bteKernelLength(ordersItemDocument.getBteKernelLength())
					.bteTubeType(ordersItemDocument.getBteTubeType())
					.ventType(ordersItemDocument.getVentType())
					.ventSize(ordersItemDocument.getVentSize())
					.ventL(ordersItemDocument.getVentL())
					.ventR(ordersItemDocument.getVentR())
					.handleLength(ordersItemDocument.getHandleLength())
					.directHandleLength(ordersItemDocument.getDirectHandleLength());
		} else if ("오픈형".equals(ordersItemDocument.getOrderType())) {
			builder.openColor(ordersItemDocument.getOpenColor())
					.openReceiverOutput(ordersItemDocument.getOpenReceiverOutput())
					.openReceiverLength(ordersItemDocument.getOpenReceiverLength())
					.openReceiverDirection(ordersItemDocument.getOpenReceiverDirection())
					.openShellType(ordersItemDocument.getOpenShellType())
					.openShellSize(ordersItemDocument.getOpenShellSize())
					.openBatteryType(ordersItemDocument.getOpenBatteryType())
					.openBteType(ordersItemDocument.getOpenBteType())
					.productNameLeft(ordersItemDocument.getProductNameLeft())
					.productNameRight(ordersItemDocument.getProductNameRight());
		}

		return builder.build();
	}
}
