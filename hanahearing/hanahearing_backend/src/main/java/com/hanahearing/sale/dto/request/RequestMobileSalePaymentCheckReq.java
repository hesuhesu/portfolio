package com.hanahearing.sale.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Schema(description = "판매 결제 요청 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RequestMobileSalePaymentCheckReq {

	private String approvalNumber;
	private String uniqueTransactionId;
}
