package com.hanahearing_mobile.auth.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/** accountList 항목 — access/refresh JWT */
@Data
public class MobileAccountTokenItem {

	@NotBlank
	private String accessToken;

	@NotBlank
	private String refreshToken;
}
