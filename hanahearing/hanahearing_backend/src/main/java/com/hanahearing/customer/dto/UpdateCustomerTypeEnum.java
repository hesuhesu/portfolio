package com.hanahearing.customer.dto;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum UpdateCustomerTypeEnum {
	SALE("SALE"),
	SALE_CANCEL("SALE_CANCEL"),
	EXPERIENCE("EXPERIENCE"),
	EXPERIENCE_CANCEL("EXPERIENCE_CANCEL");

	private final String code;
}
