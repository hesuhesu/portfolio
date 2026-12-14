package com.hanahearing.product.bulkupdate.dto.request;

import com.hanahearing.product.bulkupdate.dto.model.ProductBulkUpdateTargetItem;
import com.hanahearing.product.bulkupdate.support.ProductBulkUpdateFieldValidationSupport;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 일괄적용 작업 등록 요청 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductBulkUpdateCreateReq {

	@Schema(description = "실행 모드: IMMEDIATE, SCHEDULED", example = "SCHEDULED")
	@NotBlank(message = "실행 모드를 선택해주세요.")
	private String executionMode;

	@Schema(description = "예약 적용 일시 (SCHEDULED 시 필수)")
	private LocalDateTime scheduledAt;

	@Schema(description = "작업 설명 (사용자 입력)")
	@Size(max = 500, message = "작업 설명은 500자 이하여야 합니다.")
	private String description;

	@Schema(description = "적용 대상 상품 목록 (상품별 fields 포함)")
	@NotEmpty(message = "적용 대상 상품을 추가해주세요.")
	@Valid
	private List<ProductBulkUpdateTargetItem> targets;

	@AssertTrue(message = "executionMode는 IMMEDIATE 또는 SCHEDULED만 가능합니다.")
	public boolean isExecutionModeValid() {
		return "IMMEDIATE".equals(executionMode) || "SCHEDULED".equals(executionMode);
	}

	@AssertTrue(message = "예약 적용 시 scheduledAt은 필수입니다.")
	public boolean isScheduledAtPresentWhenScheduled() {
		if (!"SCHEDULED".equals(executionMode)) {
			return true;
		}
		return scheduledAt != null;
	}

	@AssertTrue(message = "각 대상 상품마다 변경 필드를 1개 이상 지정해야 합니다.")
	public boolean hasTargetsWithFields() {
		return ProductBulkUpdateFieldValidationSupport.hasTargetsWithFields(targets);
	}

	@AssertTrue(message = "상품별로 동일한 필드는 한 번만 선택할 수 있습니다.")
	public boolean hasNoDuplicateFieldKeysPerTarget() {
		return ProductBulkUpdateFieldValidationSupport.hasNoDuplicateFieldKeysPerTarget(targets);
	}

	@AssertTrue(message = "프로모션 적용기간에서 시작일은 종료일보다 늦을 수 없습니다.")
	public boolean isPromotionPeriodConsistent() {
		return ProductBulkUpdateFieldValidationSupport.isPromotionPeriodConsistentPerTarget(targets);
	}

	@AssertTrue(message = "제조사 프로모션 적용기간에서 시작일은 종료일보다 늦을 수 없습니다.")
	public boolean isManufacturerPromotionPeriodConsistent() {
		return ProductBulkUpdateFieldValidationSupport.isManufacturerPromotionPeriodConsistentPerTarget(targets);
	}
}
