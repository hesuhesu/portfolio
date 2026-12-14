package com.hanahearing.bank.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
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
public class EnrollBankReq {

	@Schema(description = "입금은행코드")
	@NotNull(message = "입금은행코드가 없습니다.")
	@NotEmpty(message = "입금은행코드가 없습니다.")
	private String targetBankCode;

	@Schema(description = "입금계좌번호")
	@NotNull(message = "입금계좌번호가 없습니다.")
	@NotEmpty(message = "입금계좌번호가 없습니다.")
	private String targetAccountNo;

	@Schema(description = "입금계좌별명")
	@NotNull(message = "입금계좌별명이 없습니다.")
	@NotEmpty(message = "입금계좌별명이 없습니다.")
	private String targetAccountAlias;
}
