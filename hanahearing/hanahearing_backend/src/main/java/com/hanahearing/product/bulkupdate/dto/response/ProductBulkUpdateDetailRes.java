package com.hanahearing.product.bulkupdate.dto.response;

import com.hanahearing.product.bulkupdate.dto.model.ProductBulkUpdateFieldItem;
import com.hanahearing.product.bulkupdate.dto.model.ProductBulkUpdateTargetItem;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 일괄적용 작업 상세 응답 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductBulkUpdateDetailRes {

	@Schema(description = "일괄적용 작업 ID")
	private Long productBulkUpdateId;

	@Schema(description = "실행 모드")
	private String executionMode;

	@Schema(description = "예약 적용 일시")
	private LocalDateTime scheduledAt;

	@Schema(description = "작업 상태")
	private String status;

	@Schema(description = "사용자 입력 작업 설명")
	private String description;

	@Schema(description = "요청자 user_id")
	private Long requestedByUserId;

	@Schema(description = "요청자 로그인 ID")
	private String requestedByLoginId;

	@Schema(description = "요청자 이름")
	private String requestedByName;

	@Schema(description = "대상 상품 수")
	private Integer totalCount;

	@Schema(description = "성공 건수")
	private Integer successCount;

	@Schema(description = "실패 건수")
	private Integer failCount;

	@Schema(description = "스킵 건수")
	private Integer skipCount;

	@Schema(description = "실행 시작 시각")
	private LocalDateTime startedAt;

	@Schema(description = "실행 완료 시각")
	private LocalDateTime completedAt;

	@Schema(description = "요약 메시지")
	private String summaryMessage;

	@Schema(description = "등록 시각")
	private LocalDateTime createdAt;

	@Schema(description = "수정 시각")
	private LocalDateTime updatedAt;

	@Schema(description = "변경 필드 목록")
	private List<ProductBulkUpdateFieldItem> fields;

	@Schema(description = "대상 상품 목록")
	private List<ProductBulkUpdateTargetItem> targets;
}
