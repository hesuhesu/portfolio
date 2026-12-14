package com.hanahearing.repair.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "수리 등록 Req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsertRepairReq {

	@Schema(hidden = true)
	private Long repairId;

	@Schema(description = "고객 ID")
	@NotNull(message = "고객이 없습니다.")
	@Min(value = 1, message = "고객이 없습니다.")
	private Long customerId;

	@Schema(description = "담당자 ID", hidden = true)
	@NotNull(message = "담당자가 없습니다.")
	@Min(value = 1, message = "담당자가 없습니다.")
	private Long managerId;

	@Schema(description = "가맹점 ID")
	@NotNull(message = "가맹점이 없습니다.")
	@Min(value = 1, message = "가맹점이 없습니다.")
	private Long franchiseId;

	@Schema(description = "보유 보청기 정보 ID")
	@NotNull(message = "보유 보청기 정보가 없습니다.")
	@Min(value = 1, message = "보유 보청기 정보가 없습니다.")
	private Long hearingAidInfoId;

	@Schema(description = "예약 일시")
	@NotNull(message = "예약 일시가 없습니다.")
	private LocalDate repairDate;

	@Schema(description = "수리 분류, INHOUSE - 자사수리 / FACTORY - 제조사 수리")
	@NotNull(message = "수리 분류가 없습니다.")
	@NotEmpty(message = "수리 분류가 없습니다.")
	private String repairType;

	@Schema(description = "가격 분류, PAID - 유상 / FREE - 무상 / TBD - 제조사 상담 후 결정")
	@NotNull(message = "가격 분류가 없습니다.")
	@NotEmpty(message = "가격 분류가 없습니다.")
	private String paymentType;

	// 옵션은 RepairUtil 참고
	@Schema(description = "상품 증상 - 보청기 상태, 수직선(|)으로 구분")
//	@NotNull(message = "상품 증상 - 보청기 상태가 없습니다.")
//	@NotEmpty(message = "상품 증상 - 보청기 상태가 없습니다.")
	private String productSymptomsAidStatus;

	// 옵션은 RepairUtil 참고
	@Schema(description = "상품 증상 - 음질, 수직선(|)으로 구분")
//	@NotNull(message = "상품 증상 - 음질이 없습니다.")
//	@NotEmpty(message = "상품 증상 - 음질이 없습니다.")
	private String productSymptomsSoundQuality;

	// 옵션은 RepairUtil 참고
	@Schema(description = "상품 증상 - 기능, 수직선(|)으로 구분")
//	@NotNull(message = "상품 증상 - 기능이 없습니다.")
//	@NotEmpty(message = "상품 증상 - 기능이 없습니다.")
	private String productSymptomsFunction;

	// 옵션은 RepairUtil 참고
	@Schema(description = "상품 증상 - 쉘 상태, 수직선(|)으로 구분")
//	@NotNull(message = "상품 증상 - 쉘 상태가 없습니다.")
//	@NotEmpty(message = "상품 증상 - 쉘 상태가 없습니다.")
	private String productSymptomsShellStatus;

	// 옵션은 RepairUtil 참고
	@Schema(description = "상품 증상 - 상담 요청, 수직선(|)으로 구분")
//	@NotNull(message = "상품 증상 - 상담 요청이 없습니다.")
//	@NotEmpty(message = "상품 증상 - 상담 요청이 없습니다.")
	private String productSymptomsConsultation;

	// 옵션은 RepairUtil 참고
	@Schema(description = "쉘 재제작 선택 (컬러)")
//	@NotNull(message = "쉘 재제작 선택(컬러)이 없습니다.")
//	@NotEmpty(message = "쉘 재제작 선택(컬러)이 없습니다.")
	private String shellReworkColor;

	// 옵션은 RepairUtil 참고
	@Schema(description = "쉘 재제작 선택 (방향 교체)")
//	@NotNull(message = "쉘 재제작 선택(방향 교체)이 없습니다.")
//	@NotEmpty(message = "쉘 재제작 선택(방향 교체)이 없습니다.")
	private String shellReworkSide;

	// 옵션은 RepairUtil 참고
	@Schema(description = "제조사별 기본 옵션 추가")
//	@NotNull(message = "제조사별 기본 옵션 추가가 없습니다.")
//	@NotEmpty(message = "제조사별 기본 옵션 추가가 없습니다.")
	private String shellReworkOption;

	@Schema(description = "인도예정일")
	private LocalDate deliveryDate;

	@Schema(description = "인도 완료 여부", hidden = true)
	private boolean isDelivered = false;

	@Schema(description = "수리내용")
	private String content;

	@Schema(description = "참고")
	private String remark;
}
