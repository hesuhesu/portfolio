package com.hanahearing.repair.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "수리 목록 Item Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RepairListItemData {

	@Schema(description = "수리ID")
	private Long repairId;

	@Schema(description = "수리 접수 일시")
	private LocalDate repairDate;

	@Schema(description = "보유 보청기 정보 ID")
	private Long hearingAidInfoId;

	@Schema(description = "보유 보청기 상품명")
	private String productName;

	@Schema(description = "고객 ID")
	private Long customerId;

	@Schema(description = "고객명")
	private String customerName;
	private String customerAlias;

	@Schema(description = "고객이 결제한 수리비")
	private String repairPrice;

	@Schema(description = "인도 완료 여부")
	private boolean isDelivered;

	@Schema(description = "수리 취소 일시")
	private LocalDateTime canceledDate;

	@Schema(description = "수리 상태, CANCELED-수리 취소 / DELIVERED-인도 완료 / PAID-결제 완료 / PENDING-결제 전")
	public String getRepairStatus() {
		if (getCanceledDate() != null) {
			return "CANCELED";
		} else if (isDelivered()) {
			return "DELIVERED";
		} else if (getRepairPrice() != null) {
			return "PAID";
		} else {
			return "PENDING";
		}
	}

	@Schema(description = "수리 상태명, CANCELED-수리 취소 / DELIVERED-인도 완료 / PAID-결제 완료 / PENDING-결제 전")
	public String getRepairStatusName() {
		if (getRepairStatus().equals("CANCELED")) {
			return "수리 취소";
		} else if (getRepairStatus().equals("DELIVERED")) {
			return "인도 완료";
		} else if (getRepairStatus().equals("PAID")) {
			return "결제 완료";
		} else {
			return "결제 전";
		}
	}

	@Schema(description = "수리 분류, INHOUSE - 자사 수리 / FACTORY - 제조사 수리")
	private String repairType;

	public String getRepairTypeName() {
		if (getRepairType() == null) {
			return "";
		}

		return switch (getRepairType()) {
			case "INHOUSE" -> "자사 수리";
			case "FACTORY" -> "제조사 수리";
			default -> "";
		};
	}

	@Schema(description = "가맹점 ID")
	private Long franchiseId;

	@Schema(description = "가맹점명")
	private String franchiseName;

    @Schema(description = "수리 상품 갯수")
	private Integer count;
}
