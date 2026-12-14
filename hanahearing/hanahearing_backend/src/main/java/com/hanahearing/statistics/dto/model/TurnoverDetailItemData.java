package com.hanahearing.statistics.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Objects;
import java.util.Optional;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "가맹점 별 매출입 현황 월별 상세 내역 조회 data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TurnoverDetailItemData {

	@Schema(description = "매출/매입 이력 ID")
	private Long salesPurchaseHistoryId;

	@Schema(description = "발생일")
	private LocalDate occurredAt;

	@Schema(description = "구분", example = "1이면 매입(PURCHASE), 1이 아니면 매출(SALES)")
	private Integer type;

	public String getTypeCode() {
//		if (getType() == null || getType() == 0) {
//			return "";
//		}
//
//		if (getType() == 1) {
//			return "PURCHASE";
//		} else {
//			return "SALES";
//		}

		return "";
	}

	public String getTypeName() {
		if (getType() == null || getType() == 0) {
			return "";
		}

		switch (getType()) {
			case 1, 11:
				return "매입";
			case 2, 22, 3, 33, 4, 44:
				return "매출";
			default:
				return "";
		}
	}

	@Schema(description = "상세 설명", example = "판매, 수리, 체험, 매입종류(인건비, 세금 및 보험 등..)")
	private String details;

	@Schema(description = "내용")
	private String content;

	@Schema(description = "총 금액")
	private Long totalAmount;

	private Integer paymentType;
	private String uniqueNo;
	private String approvalNo;
	private Boolean isCancelSkipVan;
	private LocalDateTime cancelledAt;
	private Boolean isNotOrdered;
	private Boolean isReturned;
	private Boolean isDeleted;

	public String getPaymentStatus() {
		// 1. 매입일 경우
		if (Objects.equals(type, 1)) {
			// 1-1. 주문으로부터 발생한 매입건이 아닐 때 빈 문자열
			if (isNotOrdered) {
				return "-";
			}

			// 1-2. 반품 여부에 따라 결제구분 표시
			if (!isReturned) {
				return "주문";
			} else {
				return "주문(환불)";
			}
		}
		// 2. 매출일 경우
		else {
			// 2-1. 카드 결제일 경우
			if (Objects.equals(paymentType, 1)) {
				// 2-1-1. 취소 아닌 경우
				if (Objects.equals(type, 2) || Objects.equals(type, 3) || Objects.equals(type, 4)) {
					String status = "카드결제";

					if (isDeleted) {
						status += "(취소)";
					}

					return status;
				}
				// 2-1-2. 취소인 경우
				else {
					// 카드사 취소 여부
					Boolean isCancelSkipVan = Optional.ofNullable(getIsCancelSkipVan()).orElse(false);

					return !isCancelSkipVan ? "카드취소" : "카드사취소";
				}
			}
			// 2-2. 현금 결제일 경우
			else {
				// 현금영수증 여부
				Boolean isCashReceipt = Objects.nonNull(getApprovalNo()) || Objects.nonNull(getUniqueNo());

				// 2-2-1. 취소 아닌 경우
				if (Objects.equals(type, 2) || Objects.equals(type, 3) || Objects.equals(type, 4)) {
					String status = !isCashReceipt ? "현금결제" : "현금결제(영수증";

					if (isDeleted) {
						status += !isCashReceipt ? "(취소)" : ", 취소)";
					} else {
						status += !isCashReceipt ? "" : ")";
					}

					return status;
				}
				// 2-2-2. 취소인 경우
				else {
					return !isCashReceipt ? "현금취소" : "현금취소(영수증)";
				}
			}
		}
	}

}
