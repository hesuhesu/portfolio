package com.hanahearing.customer.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 개인정보 선택동의(optional1/2)만 수정 — 서명·필수동의·동의일시 유지 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateCustomerTermsOptionalRequest {

	@NotBlank
	@Schema(description = "선택동의1(수집·활용) Y/N", example = "Y")
	private String optional1Agree;

	@NotBlank
	@Schema(description = "선택동의2(제3자 제공) Y/N", example = "N")
	private String optional2Agree;
}
