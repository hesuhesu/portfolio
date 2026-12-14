package com.hanahearing_mobile.home.policy;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.Optional;

/** PC 급여 청구 날짜 문자열 파싱·내구연한(+5년 1일) 공통 */
final class InsuranceContractDateUtils {

	static final int DURABILITY_YEARS = 5;
	static final int DURABILITY_EXTRA_DAYS = 1;

	private InsuranceContractDateUtils() {
	}

	static Optional<LocalDate> parseContractDate(String dateText) {
		if (dateText == null || dateText.isBlank()) {
			return Optional.empty();
		}
		try {
			return Optional.of(LocalDate.parse(dateText.trim()));
		} catch (DateTimeParseException ignored) {
			return Optional.empty();
		}
	}

	static LocalDate plusFiveYearsOneDay(LocalDate baseDate) {
		return baseDate.plusYears(DURABILITY_YEARS).plusDays(DURABILITY_EXTRA_DAYS);
	}
}
