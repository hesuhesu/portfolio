package com.hanahearing.van.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Schema(description = "결제 카드 단말기 응답 Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RequestPaymentReceiveData {

	private String serviceCode;
	private String rejectCode;
	private String rejectMessage1;
	private String uniqueTransactionId;
	private String rejectMessage2;
	private String approvalDateTime;
	private String totalAmount;
	private String taxAmount;
	private String approvalNumber;
	private String issuerCode;
	private String acquirerCode;
	private String issuerName;
	private String acquirerName;
	private String merchantNumber;
	private String maskedCardNumber;
	private String installmentMonth;
	private String processNumber;
	private String approvalCatId;
	private String signData;
	private String prMessage;

	private String statusCode;
}
