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
public class RequestPaymentReqBase {

	@Schema(description = "결제액")
	@NotNull(message = "결제액이 없습니다.")
	private Double paidAmount;

	@Schema(description = "영세 결제액")
	private Double paidAmountNoTax;

	@Schema(description = "과세 결제액")
	private Double paidAmountTax;

	@Schema(description = "결제 방법 - 1: 신용카드, 2: 현금")
	@NotNull(message = "결제 방법이 없습니다.")
	@Min(value = 1, message = "결제 방법이 없습니다.")
	private Integer paymentType;

	@Schema(description = """ 
			할부개월
			00 = 일시불(기본)
			02 = 2개월
			03 = 3개월
			04 = 4개월
			...24개월 까지
			""")
	@NotNull(message = "할부개월이 없습니다.")
	@NotEmpty(message = "할부개월이 없습니다.")
	private String installmentMonth;

	@Schema(description = "카드 단말기 응답 parsed data")
	private RequestPaymentReceiveData requestPaymentReceiveData;

	@Schema(hidden = true)
	private Integer registeredBy;

	@Schema(description = "결제 시도 상관 ID (실패 로그 묶음)")
	private String correlationId;

	@Schema(description = "클라이언트 출처 DESKTOP|MOBILE")
	private String clientSource;

}
