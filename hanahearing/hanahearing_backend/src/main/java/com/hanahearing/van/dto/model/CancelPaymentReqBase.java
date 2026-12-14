package com.hanahearing.van.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Schema(description = "결제 요청 req base")
@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class CancelPaymentReqBase {

	@Schema(description = "결제 히스토리 ID")
	@NotNull(message = "결제 히스토리 ID가 없습니다.")
	@Min(value = 1, message = "결제 히스토리 ID가 없습니다.")
	private Long salesPurchaseHistoryId;

	@Schema(description = "결제 방법 - 1: 신용카드, 2: 현금")
	@NotNull(message = "결제 방법이 없습니다.")
	@NotEmpty(message = "결제 방법이 없습니다.")
	private String paymentType;

	@Schema(description = "카드사 취소(단말기 스킵하는 취소) 여부")
	private Boolean isCancelSkipVan;

	private Integer userId;

	@Schema(description = "카드 단말기 응답 parsed data")
	private RequestPaymentReceiveData requestPaymentReceiveData;

}
