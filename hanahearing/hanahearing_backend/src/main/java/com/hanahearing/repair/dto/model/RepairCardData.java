package com.hanahearing.repair.dto.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.hanahearing.customer.dto.middle.CustomerMiddleCardCommon;
import com.hanahearing.domain.CustomerHearingAid;
import com.hanahearing.van.dto.model.PaymentItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객정보 중간 탭 수리 카드 data")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class RepairCardData implements CustomerMiddleCardCommon, SymptomAndReworkData {

	@Schema(description = "수리 ID")
	private Long repairId;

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

	@Schema(description = "고객 ID")
	private Long customerId;

	@Schema(description = "고객명")
	private String customerName;
	private String customerAlias;

	@Schema(description = "고객 생년월일")
	private String customerBirth;

	@Schema(description = "담당자 ID")
	private Long managerId;

	@Schema(description = "담당자명")
	private String managerName;

	@Schema(description = "가맹점 ID")
	private Long franchiseId;

	@Schema(description = "가맹점명")
	private String franchiseName;

	@Schema(description = "보유 보청기 정보 ID")
	private Long hearingAidInfoId;

	@Schema(description = "보유 보청기 정보")
	private CustomerHearingAid hearingAidInfo;

	@Schema(description = "예약 일시")
	private LocalDate repairDate;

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

	@Schema(description = "가격 분류, PAID - 유상 / FREE - 무상 / TBD - 제조사 상담 후 결정")
	private String paymentType;

	public String getPaymentTypeName() {
		if (getRepairType() == null) {
			return "";
		}

		return switch (getPaymentType()) {
			case "PAID" -> "유상";
			case "FREE" -> "무상";
			case "TBD" -> "제조사 상담 후 결정";
			default -> "";
		};
	}

	// 옵션은 RepairUtil 참고
	@Schema(description = "상품 증상 - 보청기 상태, 수직선(|)으로 구분")
	private String productSymptomsAidStatus;
	private String productSymptomsAidStatusName;

	// 옵션은 RepairUtil 참고
	@Schema(description = "상품 증상 - 음질, 수직선(|)으로 구분")
	private String productSymptomsSoundQuality;
	private String productSymptomsSoundQualityName;

	// 옵션은 RepairUtil 참고
	@Schema(description = "상품 증상 - 기능, 수직선(|)으로 구분")
	private String productSymptomsFunction;
	private String productSymptomsFunctionName;

	// 옵션은 RepairUtil 참고
	@Schema(description = "상품 증상 - 쉘 상태, 수직선(|)으로 구분")
	private String productSymptomsShellStatus;
	private String productSymptomsShellStatusName;

	// 옵션은 RepairUtil 참고
	@Schema(description = "상품 증상 - 상담 요청, 수직선(|)으로 구분")
	private String productSymptomsConsultation;
	private String productSymptomsConsultationName;

	@Schema(description = "고객이 결제한 수리비")
	private String repairPrice;

	// 옵션은 RepairUtil 참고
	@Schema(description = "쉘 재제작 선택 (컬러)")
	private String shellReworkColor;
	private String shellReworkColorName;

	// 옵션은 RepairUtil 참고
	@Schema(description = "쉘 재제작 선택 (방향 교체)")
	private String shellReworkSide;
	private String shellReworkSideName;

	// 옵션은 RepairUtil 참고
	@Schema(description = "제조사별 기본 옵션 추가")
	private String shellReworkOption;
	private String shellReworkOptionName;

	@Schema(description = "인도예정일")
	private LocalDate deliveryDate;

	@Schema(description = "인도 완료 여부")
	private boolean isDelivered;

	@Schema(description = "수리내용")
	private String content;

	@Schema(description = "참고")
	private String remark;

	@Schema(description = "등록일시")
	private LocalDateTime createdDate;

	@Schema(description = "취소일시")
	private LocalDateTime canceledDate;

	@Schema(description = "수리접수 완료일")
	private LocalDate receiptDate;

	@Schema(description = "결제 항목")
	private List<PaymentItemData> paymentItemInfo;

	@Schema(description = "카드 타입")
	@JsonProperty("dataType")
	private final String dataType = "repair";

	@Override
	@JsonProperty("createdDateForSort")
	public LocalDateTime getDateForSort() {
		return repairDate.atStartOfDay();
	}
}
