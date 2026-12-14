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
public class InquiryBankReq {

	@Schema(description = "이체일")
	@NotNull(message = "이체일이 없습니다.")
	@NotEmpty(message = "이체일이 없습니다.")
	private String transferDate;

	@Schema(description = "조회고유번호")
	@NotNull(message = "조회고유번호가 없습니다.")
	@NotEmpty(message = "조회고유번호가 없습니다.")
	private String transferInquiryCode;
}
