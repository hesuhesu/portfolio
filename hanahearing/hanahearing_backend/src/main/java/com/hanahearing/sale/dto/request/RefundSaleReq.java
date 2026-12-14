package com.hanahearing.sale.dto.request;

import com.hanahearing.sale.dto.model.RefundSaleItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Schema(description = "판매 취소 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RefundSaleReq {

	@Schema(description = "판매 ID")
	@NotNull(message = "판매 건 ID가 없습니다.")
	@Min(value = 1, message = "판매 건 ID가 없습니다.")
	private Long saleId;

	@Schema(description = "판매 품목")
	@NotNull(message = "판매 품목이 없습니다.")
	@NotEmpty(message = "판매 품목이 없습니다.")
	@Valid
	private List<RefundSaleItemData> refundSaleItemDataList;
}
