package com.hanahearing.product.bulkupdate.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 일괄적용 작업 목록 행 (화면 테이블용 최소 필드) */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductBulkUpdateListItemRes {

	@Schema(description = "일괄적용 작업 ID")
	private Long productBulkUpdateId;

	@Schema(description = "사용자 입력 작업 설명")
	private String description;

	@Schema(description = "설정된 대상 상품 수")
	private Integer totalCount;

	@Schema(description = "작업 상태")
	private String status;

	@Schema(description = "등록 시각")
	private LocalDateTime createdAt;

	@Schema(description = "예약 적용 일시 또는 즉시 실행 일시")
	private LocalDateTime executionAt;

	@Schema(description = "등록자 이름")
	private String requestedByName;

	@Schema(description = "첫 대상 상품의 제조사 프로모션 시작일")
	private String manufacturerPromotionStartDate;

	@Schema(description = "첫 대상 상품의 제조사 프로모션 종료일")
	private String manufacturerPromotionEndDate;

	@Schema(description = "첫 대상 상품의 프로모션 시작일")
	private String promotionStartDate;

	@Schema(description = "첫 대상 상품의 프로모션 종료일")
	private String promotionEndDate;
}
