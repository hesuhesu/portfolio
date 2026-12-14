package com.hanahearing.sale.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Schema(description = "판매 인도완료 취소 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeliverCancelSaleReq {

	@Schema(description = "판매 ID")
	@NotNull(message = "판매 건 ID가 없습니다.")
	@Min(value = 1, message = "판매 건 ID가 없습니다.")
	private Long saleId;
}
