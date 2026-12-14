package com.hanahearing.experience.dto.model;

import static com.hanahearing.inventory.dto.InventoryTypeEnum.INVENTORY_TYPE_SCHEMA;

import com.hanahearing.product.dto.ProductDetailData;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "체험 상세 Item Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExperienceDetailItemData {

	@Schema(description = "체험 상세 ID")
	private Long experienceDetailId;

	@Schema(description = "체험 ID")
	private Long experienceId;

	@Schema(description = "재고 ID")
	private Long inventoryId;

	@Schema(description = "상품 ID")
	private Long productId;

	@Schema(description = "상품명")
	private String productName;

	@Schema(description = "시리얼번호")
	private String serialNumber;

	@Schema(description = "방향 (Lt/Rt)")
	private String side;

	@Schema(description = "색상")
	private String color;

	@Schema(description = "판매가 (등록 시 NULL, 수정 시 입력)")
	private Long payAmount;

	@Schema(description = INVENTORY_TYPE_SCHEMA)
	private String inventoryType;

	@Schema(description = "보증기간 (개월)")
	private Integer warrantyPeriod;

	@Schema(description = "과세 유형")
	private String taxType;

	@Schema(description = "상품 정보")
	private ProductDetailData productDetailData;

	@Schema(description = "반품 D-Day (음수 = 만료)")
	private Integer returnDday;
}
