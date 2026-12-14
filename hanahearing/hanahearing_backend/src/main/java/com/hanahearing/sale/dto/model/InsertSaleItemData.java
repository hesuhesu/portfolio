package com.hanahearing.sale.dto.model;


import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "판매 등록 Item Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsertSaleItemData {

	@Schema(description = "판매 상세ID", hidden = true)
	private Long saleDetailId;

	@Schema(description = "재고 ID (선결제 시 null 가능)")
	private Long inventoryId;

	@Schema(description = "개별 상품ID")
	@NotNull(message = "상품 ID가 없습니다.")
	@Min(value = 1, message = "상품 ID가 없습니다.")
	private Long productId;

	@Schema(description = "제품방향 (Lt/Rt)")
	private String side;

	@Schema(description = "색상 (Black, Beige, Red, Blue)")
	private String color = "";

	@Schema(description = "보증일")
	@NotNull(message = "보증일을 입력해주세요.")
	@NotEmpty(message = "보증일을 입력해주세요.")
	private String warrantyPeriod;

	@Schema(description = "결제 금액")
	@NotNull(message = "결제 금액을 입력해주세요.")
	private Long payAmount;

	@Schema(description = "세금 유형 / 1.과세, 2.영세")
	private String taxType;

	@Schema(description = "시리얼번호")
	private String serialNumber;

	@Schema(description = "판매ID", hidden = true)
	private Long saleId; // DB insert 후 useGeneratedKeys로 가져온 것을 setting
}
