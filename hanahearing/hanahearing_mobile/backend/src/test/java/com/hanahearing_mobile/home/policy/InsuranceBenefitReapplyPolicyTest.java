package com.hanahearing_mobile.home.policy;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing_mobile.home.dto.InsuranceBenefitRow;
import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;

class InsuranceBenefitReapplyPolicyTest {

	@Test
	void findNextReapply_usesForm11DatePlusFiveYearsOneDay() {
		InsuranceBenefitRow row = new InsuranceBenefitRow();
		row.setForm11Date("2025-09-04");

		var result = InsuranceBenefitReapplyPolicy.findNextReapply(
				List.of(row),
				LocalDate.of(2026, 7, 3));

		assertThat(result).isPresent();
		assertThat(result.get().getEligibleDate()).isEqualTo(LocalDate.of(2030, 9, 5));
		assertThat(result.get().getDaysUntil()).isEqualTo(1524);
		assertThat(result.get().isAvailableNow()).isFalse();
	}

	@Test
	void findNextReapply_returnsAvailableNow_whenEligibleDatePassed() {
		InsuranceBenefitRow row = new InsuranceBenefitRow();
		row.setForm11Date("2020-01-01");

		var result = InsuranceBenefitReapplyPolicy.findNextReapply(
				List.of(row),
				LocalDate.of(2026, 7, 3));

		assertThat(result).isPresent();
		assertThat(result.get().isAvailableNow()).isTrue();
		assertThat(result.get().getDaysUntil()).isZero();
	}
}
