package com.hanahearing.customer.mobileappcode.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class IssueMoAppCodeResponse {

	private Long appCodeId;
	private Long customerId;
	private String code;
}
