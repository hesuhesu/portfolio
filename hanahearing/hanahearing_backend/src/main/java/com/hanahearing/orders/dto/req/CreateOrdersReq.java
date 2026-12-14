package com.hanahearing.orders.dto.req;

import com.hanahearing.domain.OrdersItem;
import com.hanahearing.domain.OrdersItemDocument;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import java.util.List;
import java.util.Objects;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class CreateOrdersReq {

	@Schema(description = "주문 상품 데이터 목록", example = "")
	@Valid
	private List<OrdersItemReq> ordersItemReqList;

	@Data
	@Builder
	@AllArgsConstructor
	@NoArgsConstructor
	public static class OrdersItemReq {

		@Schema(description = "상품 index", example = "1")
		private Integer productIndex;

		@Schema(description = "상품 ID", example = "1")
		private Integer productId;

		@Schema(description = "착용 귀 방향 (예: Lt / Rt) Au는 사라짐", example = "Rt")
		private String earSide;

		@Schema(description = "수량", example = "1")
		@Min(value = 1, message = "수량은 1개 이상 입력해 주세요.")
		private Integer quantity;

		@Schema(description = "종류(주문서 작성했는지 검사용)", example = "귓속형")
		private String hearingAidTypeKor;

		@Schema(description = "구매 단가", example = "1000000")
		@Min(value = 0, message = "구매 단가는 0 이상으로 입력해 주세요.")
		private Long purchaseUnitPrice;

		@Schema(description = "구매 총 가격", example = "1000000")
		@Min(value = 0, message = "구매 총 가격은 0 이상으로 입력해 주세요.")
		private Long purchaseTotalPrice;

		@Schema(description = "상품 이름", example = "오픈형 보청기")
		private String productName;

		@Schema(description = "제조사 ID", example = "1")
		private Integer manufacturerId;

		@Schema(description = "카테고리 ID, 1:보청기, 2: 보청기 외", example = "1")
		private Integer categoryId;

		@Schema(description = "카테고리명", example = "1")
		private String productCategoryName;

		@Schema(description = "제품 별 발주 상세 상태", example = "접수")
		private String ordersState;

		@Schema(description = "정렬(그룹)용 번호", example = "")
		private String sortingNumber;

	@Schema(description = "선결제 품목 ID (선결제 상품인 경우)", example = "null")
	private Long saleDetailId;

	@Schema(description = "체험 선결제 품목 ID (체험 선결제 상품인 경우)", example = "null")
	private Long experienceDetailId;

		@Schema(description = "보청기 로열티 금액")
		private Integer hearingAidRoyalty;

		@Schema(description = "주문서 데이터", example = "")
		private OrdersItemDocumentReq ordersItemDocumentReq;

		public OrdersItem toEntity(Long ordersId) {
			return OrdersItem.builder()
					.ordersId(ordersId)
					.productId(this.productId)
					.earSide(this.earSide)
					.quantity(this.quantity)
					.hearingAidRoyalty(this.hearingAidRoyalty)
					.purchaseUnitPrice(Objects.requireNonNullElse(this.purchaseUnitPrice, 0L))
					.purchaseTotalPrice(Objects.requireNonNullElse(
							this.purchaseTotalPrice + (this.hearingAidRoyalty * this.quantity), 0L))
					.productName(this.productName)
					.manufacturerId(this.manufacturerId)
					.categoryId(this.categoryId)
					.hearingAidTypeKor(this.hearingAidTypeKor)
					.ordersState("1")
					.sortingNumber(this.sortingNumber)
					.saleDetailId(this.saleDetailId)
					.experienceDetailId(this.experienceDetailId)
					.build();
		}
	}

	@Data
	@Builder
	@AllArgsConstructor
	@NoArgsConstructor
	public static class OrdersItemDocumentReq {

		@Schema(description = "공통 / 주문 상품 분류 : 귀고리형 , 귀속형, 이어몰드형 등등이고 귀속형과 이어몰드형만 주문서 있음", example = "귓속형")
		private String orderType;

		@Schema(description = "공통 / 주문서 작성일", example = "2025-04-28")
		private String orderDate;

		@Schema(description = "공통(?) / 보조금 신청 여부", example = "N")
		private String isAssistanceApplied;

		@Schema(description = "공통 / 출고요청 일자", example = "2025-05-05")
		private String deliveryRequestDate;

		@Schema(description = "공통 / 주문업체명", example = "하나보청기 강남점")
		private String orderCompanyName;

		@Schema(description = "공통 / 주문업체 연락처", example = "02-1234-5678")
		private String orderCompanyContact;

		@Schema(description = "공통 / 고객명", example = "김하나")
		private String customerName;

		@Schema(description = "공통 / 고객 생년월일", example = "1970-01-01")
		private String customerBirthdate;

		@Schema(description = "공통(?) / 보청기 착용 경험 여부 : 유/무", example = "유")
		private String hasHearingAidExperience;

		@Schema(description = "공통 / 우측 125 청력", example = "20")
		private String htr125;

		@Schema(description = "공통 / 좌측 125 청력", example = "25")
		private String htl125;

		@Schema(description = "공통 / 우측 250 청력", example = "30")
		private String htr250;

		@Schema(description = "공통 / 좌측 250 청력", example = "35")
		private String htl250;

		@Schema(description = "공통 / 우측 500 청력", example = "40")
		private String htr500;

		@Schema(description = "공통 / 좌측 500 청력", example = "45")
		private String htl500;

		@Schema(description = "공통 / 우측 1K 청력", example = "50")
		private String htr1000;

		@Schema(description = "공통 / 좌측 1K 청력", example = "55")
		private String htl1000;

		@Schema(description = "공통 / 우측 1.5K 청력", example = "60")
		private String htr1500;

		@Schema(description = "공통 / 좌측 1.5K 청력", example = "65")
		private String htl1500;

		@Schema(description = "공통 / 우측 2K 청력", example = "70")
		private String htr2000;

		@Schema(description = "공통 / 좌측 2K 청력", example = "75")
		private String htl2000;

		@Schema(description = "공통 / 우측 3K 청력", example = "80")
		private String htr3000;

		@Schema(description = "공통 / 좌측 3K 청력", example = "85")
		private String htl3000;

		@Schema(description = "공통 / 우측 4K 청력", example = "90")
		private String htr4000;

		@Schema(description = "공통 / 좌측 4K 청력", example = "95")
		private String htl4000;

		@Schema(description = "공통 / 우측 6K 청력", example = "100")
		private String htr6000;

		@Schema(description = "공통 / 좌측 6K 청력", example = "105")
		private String htl6000;

		@Schema(description = "공통 / 우측 8K 청력", example = "110")
		private String htr8000;

		@Schema(description = "공통 / 좌측 8K 청력", example = "115")
		private String htl8000;

		/*
		 * 귓속형
		 */
		@Schema(description = "귓속형 / 우측 제품명", example = "귓속형 RH")
		private String productNameRight;

		@Schema(description = "귓속형 / 좌측 제품명", example = "귓속형 LH")
		private String productNameLeft;

		@Schema(description = "귓속형 / 쉘 타입", example = "Full Shell")
		private String shellType;

		@Schema(description = "귓속형 / 우측 배터리", example = "312")
		private String batteryRight;

		@Schema(description = "귓속형 / 좌측 배터리", example = "312")
		private String batteryLeft;

		@Schema(description = "귓속형 / 배터리 출력(이득)", example = "High")
		private String batteryOutput;

		@Schema(description = "귓속형 / 우측 Vent", example = "Standard")
		private String ventRight;

		@Schema(description = "귓속형 / 좌측 Vent", example = "Standard")
		private String ventLeft;

		@Schema(description = "귓속형 / 벤트 제조사 권장 체크 여부, Y / N", example = "Y")
		private String isVentManufacturerRecommended;

		@Schema(description = "귓속형 / Vent 길이", example = "5mm")
		private String ventLength;

		@Schema(description = "귓속형 / 쉘 색상", example = "Beige")
		private String shellColor;

		@Schema(description = "귓속형 / 면판 색상", example = "Black")
		private String faceplateColor;

		@Schema(description = "귓속형 / 손잡이", example = "String")
		private String handleType;

		@Schema(description = "귓속형 / 옵션선택", example = "Telecoil")
		private String optionChoice;

		@Schema(description = "귓속형 / 왁스 가드", example = "HF4")
		private String waxGuard;

		@Schema(description = "귓속형 / 액세서리", example = "Cleaning Kit")
		private String accessories;

		@Schema(description = "공통 / 배송 방법")
		private String deliveryMethod;

		@Schema(description = "공통 / 기타 요청 사항")
		private String additionalRequests;

		/*
		 * 이어몰드형
		 */
		@Schema(description = "이어몰드형 / RIC 쉘 형태 1(위)", example = "Half Shell")
		private String ricShellType1;

		@Schema(description = "이어몰드형 / RIC 쉘 형태 2(아래)", example = "Canal")
		private String ricShellType2;

		@Schema(description = "이어몰드형 / RIC 커널 길이", example = "Long")
		private String ricKernelLength;

		@Schema(description = "이어몰드형 / RIC 코팅 종류", example = "Soft")
		private String ricCoatingType;

		@Schema(description = "이어몰드형 / RIC 쉘 색상", example = "Clear")
		private String ricShellColor;

		// 왼쪽 라벨 값. 기존 ric_receiver 컬럼에 저장한다.
		@Schema(description = "이어몰드형 / RIC 리시버 왼쪽", example = "MP")
		private String ricReceiver;

		// 오른쪽 라벨 값. ric_receiver_2 컬럼에 저장한다.
		@Schema(description = "이어몰드형 / RIC 리시버 오른쪽", example = "LP")
		private String ricReceiver2;

		@Schema(description = "이어몰드형 / RIC 왁스 귀지 방지", example = "Yes")
		private String ricWaxGuard;

		@Schema(description = "이어몰드형 / BTE 쉘 형태 1(위)", example = "Standard")
		private String bteShellType1;

		@Schema(description = "이어몰드형 / BTE 쉘 형태 2(위)", example = "Slim Tube")
		private String bteShellType2;

		@Schema(description = "이어몰드형 / BTE 커널 길이", example = "Short")
		private String bteKernelLength;

		@Schema(description = "이어몰드형 / BTE 튜브 종류", example = "Standard")
		private String bteTubeType;

		@Schema(description = "이어몰드형 / 벤트 종류", example = "Open")
		private String ventType;

		@Schema(description = "이어몰드형 / 벤트 크기", example = "2mm")
		private String ventSize;

		@Schema(description = "이어몰드형 / 좌측 벤트 정보", example = "Round")
		private String ventL;

		@Schema(description = "이어몰드형 / 우측 벤트 정보", example = "Slit")
		private String ventR;

		@Schema(description = "이어몰드형 / 손잡이 길이", example = "Long")
		private String handleLength;

		@Schema(description = "이어몰드형 / 직접 요청 핸들 길이", example = "7mm")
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


		public OrdersItemDocument toEntity(Long ordersItemId) {
			OrdersItemDocument.OrdersItemDocumentBuilder builder = OrdersItemDocument.builder()
					.ordersItemId(ordersItemId)
					.orderType(this.orderType)
					.orderDate(this.orderDate)
					.isAssistanceApplied(this.isAssistanceApplied)
					.deliveryRequestDate(this.deliveryRequestDate)
					.orderCompanyName(this.orderCompanyName)
					.orderCompanyContact(this.orderCompanyContact)
					.customerName(this.customerName)
					.customerBirthdate(this.customerBirthdate)
					.hasHearingAidExperience(this.hasHearingAidExperience)
					.htr125(this.htr125)
					.htl125(this.htl125)
					.htr250(this.htr250)
					.htl250(this.htl250)
					.htr500(this.htr500)
					.htl500(this.htl500)
					.htr1000(this.htr1000)
					.htl1000(this.htl1000)
					.htr1500(this.htr1500)
					.htl1500(this.htl1500)
					.htr2000(this.htr2000)
					.htl2000(this.htl2000)
					.htr3000(this.htr3000)
					.htl3000(this.htl3000)
					.htr4000(this.htr4000)
					.htl4000(this.htl4000)
					.htr6000(this.htr6000)
					.htl6000(this.htl6000)
					.htr8000(this.htr8000)
					.htl8000(this.htl8000)
					.deliveryMethod(this.deliveryMethod)
					.additionalRequests(this.additionalRequests);

			if ("B".equals(this.orderType)) {
				builder.productNameRight(this.productNameRight)
						.productNameLeft(this.productNameLeft)
						.shellType(this.shellType)
						.batteryRight(this.batteryRight)
						.batteryLeft(this.batteryLeft)
						.batteryOutput(this.batteryOutput)
						.ventRight(this.ventRight)
						.ventLeft(this.ventLeft)
						.isVentManufacturerRecommended(this.isVentManufacturerRecommended)
						.ventLength(this.ventLength)
						.shellColor(this.shellColor)
						.faceplateColor(this.faceplateColor)
						.handleType(this.handleType)
						.optionChoice(this.optionChoice)
						.waxGuard(this.waxGuard)
						.accessories(this.accessories);
			} else if ("이어몰드".equals(this.orderType)) {
				builder.ricShellType1(this.ricShellType1)
						.ricShellType2(this.ricShellType2)
						.ricKernelLength(this.ricKernelLength)
						.ricCoatingType(this.ricCoatingType)
						.ricShellColor(this.ricShellColor)
						// 왼쪽은 ric_receiver, 오른쪽은 ric_receiver_2. 신규 INSERT 에서도 ric_receiver 를 비우지 않는다.
						.ricReceiver(this.ricReceiver)
						.ricReceiver2(this.ricReceiver2)
						.ricWaxGuard(this.ricWaxGuard)
						.bteShellType1(this.bteShellType1)
						.bteShellType2(this.bteShellType2)
						.bteKernelLength(this.bteKernelLength)
						.bteTubeType(this.bteTubeType)
						.ventType(this.ventType)
						.ventSize(this.ventSize)
						.ventL(this.ventL)
						.ventR(this.ventR)
						.handleLength(this.handleLength)
						.directHandleLength(this.directHandleLength);
			} else if ("오픈형".equals(this.orderType)) {
				builder.openColor(this.openColor)
						.openReceiverOutput(this.openReceiverOutput)
						.openReceiverLength(this.openReceiverLength)
						.openReceiverDirection(this.openReceiverDirection)
						.openShellType(this.openShellType)
						.openShellSize(this.openShellSize)
						.openBatteryType(this.openBatteryType)
						.openBteType(this.openBteType)
						.productNameLeft(this.productNameLeft)
						.productNameRight(this.productNameRight);
			}

			return builder.build();
		}
	}


}
