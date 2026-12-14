package com.hanahearing_mobile.home.policy;

import com.hanahearing_mobile.home.dto.InsuranceBenefitRow;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import lombok.Builder;
import lombok.Getter;

/** 급여 청구 내구연한 — PC 표준계약서 contract_dt + 5년 1일 */
public final class InsuranceDurabilityPolicy {

	private InsuranceDurabilityPolicy() {
	}

	@Getter
	@Builder
	public static class NearestDurabilityEnd {
		private final String productName;
		private final LocalDate endDate;
		private final long daysUntil;
	}

	public static Optional<NearestDurabilityEnd> findNearestEnd(
			List<InsuranceBenefitRow> rows, LocalDate today) {
		if (rows == null || rows.isEmpty()) {
			return Optional.empty();
		}

		return rows.stream()
				.map(row -> toEnd(row, today))
				.flatMap(Optional::stream)
				.filter(end -> end.getDaysUntil() >= 0)
				.min(Comparator.comparing(NearestDurabilityEnd::getDaysUntil));
	}

	private static Optional<NearestDurabilityEnd> toEnd(
			InsuranceBenefitRow row, LocalDate today) {
		return InsuranceContractDateUtils.parseContractDate(row.getStandardContractDt())
				.map(baseDate -> {
					LocalDate endDate =
							InsuranceContractDateUtils.plusFiveYearsOneDay(baseDate);
					long daysUntil = ChronoUnit.DAYS.between(today, endDate);
					return NearestDurabilityEnd.builder()
							.productName(row.getProductName())
							.endDate(endDate)
							.daysUntil(daysUntil)
							.build();
				});
	}
}
