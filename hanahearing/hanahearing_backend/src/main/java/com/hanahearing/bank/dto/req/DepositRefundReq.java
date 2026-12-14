package com.hanahearing.bank.dto.req;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DepositRefundReq {

	@Schema(description = "가맹점 ID", example = "1")
	@NotNull(message = "가맹점 ID는 필수입니다.")
	@Min(value = 1, message = "가맹점 ID는 필수입니다.")
	private Integer franchiseId;

	@Schema(description = "환불 금액")
	@NotNull(message = "환불 금액이 없습니다.")
	@NotEmpty(message = "환불 금액이 없습니다.")
	private String transferAmount;

	@JsonIgnore
	private Long depositTransactionId;
}
