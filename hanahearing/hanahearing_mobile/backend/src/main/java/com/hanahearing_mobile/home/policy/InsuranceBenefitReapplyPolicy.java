package com.hanahearing_mobile.home.policy;

import com.hanahearing_mobile.home.dto.InsuranceBenefitRow;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import lombok.Builder;
import lombok.Getter;

/** 급여 재신청 — PC 지급청구서 계약일(form11_date) + 5년 1일 */
public final class InsuranceBenefitReapplyPolicy {

	private InsuranceBenefitReapplyPolicy() {
	}

	@Getter
	@Builder
	public static class NextBenefitReapply {
		private final LocalDate eligibleDate;
		private final long daysUntil;
		private final boolean availableNow;
	}

	public static Optional<NextBenefitReapply> findNextReapply(
			List<InsuranceBenefitRow> rows, LocalDate today) {
		if (rows == null || rows.isEmpty()) {
			return Optional.empty();
		}

		return rows.stream()
				.map(row -> resolveForDocument(row, today))
				.flatMap(Optional::stream)
				.min(Comparator
						.comparing(NextBenefitReapply::isAvailableNow).reversed()
						.thenComparing(NextBenefitReapply::getDaysUntil)
						.thenComparing(NextBenefitReapply::getEligibleDate));
	}

	private static Optional<NextBenefitReapply> resolveForDocument(
			InsuranceBenefitRow row, LocalDate today) {
		return InsuranceContractDateUtils.parseContractDate(row.getForm11Date())
				.map(signatureDate -> {
					LocalDate eligibleDate =
							InsuranceContractDateUtils.plusFiveYearsOneDay(signatureDate);
					boolean availableNow = !today.isBefore(eligibleDate);
					long daysUntil = availableNow
							? 0L
							: ChronoUnit.DAYS.between(today, eligibleDate);
					return NextBenefitReapply.builder()
							.eligibleDate(eligibleDate)
							.daysUntil(daysUntil)
							.availableNow(availableNow)
							.build();
				});
	}
}
