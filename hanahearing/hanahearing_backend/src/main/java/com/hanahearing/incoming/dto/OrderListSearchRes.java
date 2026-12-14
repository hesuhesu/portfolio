package com.hanahearing.incoming.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;

@Data
public class OrderListSearchRes {

	@Schema(description = "주문ID")
	private int ordersId;

	/*@Schema(description = "주문 고유 코드")
	private String orderCode;*/

	@Schema(description = "담당자명")
	private String chargeName;


	@Schema(description = "실제 주문이 발생한 날짜")
	private LocalDate ordersAt;

	@Schema(description = "주문 상품 요약 (예: 보청기 A 외 1건)")
	private String orderProductSummary;

    @Schema(description = "고객명")
    private String customerName;

}
