package com.hanahearing.customer.listeningrecord.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum CustomerListeningRecordFilter {

	ALL("ALL"),
	MONTH("MONTH"),
	TODAY("TODAY");

	private final String code;

	public static CustomerListeningRecordFilter from(String value) {
		if (value == null || value.isBlank()) {
			return ALL;
		}
		for (CustomerListeningRecordFilter filter : values()) {
			if (filter.code.equalsIgnoreCase(value.trim())) {
				return filter;
			}
		}
		return ALL;
	}
}
