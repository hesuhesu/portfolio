package com.hanahearing.customer.mobileappcode.dto.response;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class IssueMoAppOtpResponse {

	private String otp;
	private LocalDateTime expiresAt;
}
