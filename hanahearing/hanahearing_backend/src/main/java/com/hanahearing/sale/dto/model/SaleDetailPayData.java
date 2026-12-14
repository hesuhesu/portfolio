package com.hanahearing.sale.dto.model;

import com.hanahearing.van.dto.model.PaymentItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Schema(description = "판매 상세 결제 Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SaleDetailPayData {

	@Schema(description = "총 결제 금액")
	private String totalAmount;

	@Schema(description = "결제 완료 금액")
	private String paidAmount;

	@Schema(description = "미수금")
	private String unpaidAmount;

	@Schema(description = "결제 항목 목록")
	private List<PaymentItemData> payItemDataList;
}
