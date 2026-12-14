package com.hanahearing_mobile.home.policy;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing_mobile.home.dto.InsuranceBenefitRow;
import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;

class InsuranceDurabilityPolicyTest {

	@Test
	void findNearestEnd_usesStandardContractDtPlusFiveYearsOneDay() {
		InsuranceBenefitRow row = new InsuranceBenefitRow();
		row.setStandardContractDt("2022-01-15");
		row.setProductName("리사운드 키 4");

		var result = InsuranceDurabilityPolicy.findNearestEnd(
				List.of(row),
				LocalDate.of(2026, 7, 3));

		assertThat(result).isPresent();
		assertThat(result.get().getProductName()).isEqualTo("리사운드 키 4");
		assertThat(result.get().getEndDate()).isEqualTo(LocalDate.of(2027, 1, 16));
		assertThat(result.get().getDaysUntil()).isEqualTo(197);
	}
}
