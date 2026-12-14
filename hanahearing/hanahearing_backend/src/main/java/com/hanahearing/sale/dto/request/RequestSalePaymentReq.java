package com.hanahearing.sale.dto.request;

import com.hanahearing.van.dto.model.RequestPaymentReqBase;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;


@EqualsAndHashCode(callSuper = true)
@Schema(description = "판매 결제 요청 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class RequestSalePaymentReq extends RequestPaymentReqBase {

	@Schema(description = "판매 ID")
	@NotNull(message = "판매 ID가 없습니다.")
	@Min(value = 1, message = "판매 ID가 없습니다.")
	private Long saleId;

	private Long userId;

	Boolean isSkipSend = false;
}
