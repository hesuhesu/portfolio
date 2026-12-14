package com.hanahearing.sale.dto.model;


import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "판매 수정 Item Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateSaleItemData {

	@Schema(description = "판매 상세 ID")
	@NotNull(message = "판매 상세 ID가 없습니다.")
	@Min(value = 1, message = "판매 상세 ID가 없습니다.")
	private Long saleDetailId;

	@Schema(description = "재고 ID (시리얼번호 반영 시 사용)")
	private Long inventoryId;

	@Schema(description = "제품방향 (Lt/Rt)")
	private String side;

	@Schema(description = "보증일")
	private Integer warrantyPeriod;

	@Schema(description = "색상")
	private String color;

	@Schema(description = "시리얼번호")
	private String serialNumber;

	@Schema(description = "결제 금액")
	@NotNull(message = "결제 금액을 입력해주세요.")
	private Long payAmount;
}
