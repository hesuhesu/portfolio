package com.hanahearing_mobile.auth.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class MobileLoginRequest {

	@NotBlank(message = "OTP를 입력해주세요.")
	private String otp;
}
