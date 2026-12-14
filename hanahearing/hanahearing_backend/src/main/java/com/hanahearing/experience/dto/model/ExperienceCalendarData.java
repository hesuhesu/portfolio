package com.hanahearing.experience.dto.model;

import com.hanahearing.product.dto.ProductDetailData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "체험 캘린더 data")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ExperienceCalendarData {

	@Schema(description = "체험 ID")
	private Long experienceId;

	@Schema(description = "체험 시작기간")
	private LocalDateTime experienceStartAt;

	@Schema(description = "체험 종료기간")
	private LocalDateTime experienceEndAt;

	@Schema(description = "선택한 보청기 재고")
	private Long inventoryId;

	@Schema(description = "방향")
	private String side;

	@Schema(description = "선택한 보청기 재고의 상품 ID")
	private Long productId;

	@Schema(description = "상품 정보 데이터", example = "")
	private ProductDetailData productDetailData;

	@Schema(description = "체험 구분")
	private String experienceType;

	@Schema(description = "고객ID")
	private Long customerId;

	@Schema(description = "고객명")
	private String customerName;
	private String customerAlias;

	@Schema(description = "체험 취소일시")
	private LocalDateTime canceledAt;

	@Schema(description = "체험 품목 목록")
	private List<ExperienceDetailItemData> itemDataList = new ArrayList<>();
}
