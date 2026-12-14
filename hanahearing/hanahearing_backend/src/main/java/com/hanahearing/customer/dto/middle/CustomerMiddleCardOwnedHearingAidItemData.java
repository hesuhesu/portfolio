package com.hanahearing.customer.dto.middle;

import com.hanahearing.product.dto.ProductDetailData;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객정보 중간 탭 카드 보유 보청기 data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerMiddleCardOwnedHearingAidItemData {

	@Schema(description = "보청기 정보(보유보청기ID)")
	private String customerHearingAidId;

	@Schema(description = "상품ID")
	private Long productId;

	@Schema(description = "상품 정보")
	private ProductDetailData productDetailData;

	@Schema(description = "시리얼 넘버")
	private String serialNumber;

	@Schema(description = "보청기 방향 (Lt/Rt)")
	private String side;

	@Schema(description = "비고")
	private String remarks;

	@Schema(description = "사용 중 여부 (1 - 사용중, 0 - 사용중 아님)")
	private Boolean useFlag;

	@Schema(description = "보조금 대상여부 (1 - 대상, 0 - 비대상)")
	private Boolean canSubsidy;
}
