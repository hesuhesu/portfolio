package com.hanahearing.product.bulkupdate.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 일괄적용 대상 상품 항목 (요청: id·스냅샷 / 응답: 실행 결과 포함) */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductBulkUpdateTargetItem {

	@Schema(description = "적용 대상 product_id")
	@NotNull(message = "적용 대상 상품 ID를 입력해주세요.")
	private Long productId;

	@Schema(description = "등록 시점 상품코드 스냅샷")
	private String productCode;

	@Schema(description = "등록 시점 상품명 스냅샷")
	private String productName;

	@Schema(description = "제조사명 (상세 응답 전용, product 실시간 조회)")
	private String manufacturerName;

	@Schema(description = "분류명 (상세 응답 전용, product 실시간 조회)")
	private String categoryName;

	@Schema(description = "플랫폼명 (상세 응답 전용, product 실시간 조회)")
	private String platformName;

	@Schema(description = "보조금 지원 여부 (상세 응답 전용, product 실시간 조회)")
	private Boolean canSubsidy;

	@Schema(description = "상품별 변경 필드 목록")
	@NotEmpty(message = "변경할 필드를 추가해주세요.")
	@Valid
	private List<ProductBulkUpdateFieldItem> fields;

	@Schema(description = "적용 전 필드 스냅샷 (상세 응답 전용). product JOIN + change_log.before_value")
	private List<ProductBulkUpdateFieldItem> beforeFields;

	@Schema(description = "대상 실행 상태 (응답 전용): PENDING, SUCCESS, FAILED, SKIPPED")
	private String status;

	@Schema(description = "실패·스킵 코드 (응답 전용)")
	private String errorCode;

	@Schema(description = "실패·스킵 메시지 (응답 전용)")
	private String errorMessage;

	@Schema(description = "적용 시각 (응답 전용)")
	private LocalDateTime appliedAt;
}
