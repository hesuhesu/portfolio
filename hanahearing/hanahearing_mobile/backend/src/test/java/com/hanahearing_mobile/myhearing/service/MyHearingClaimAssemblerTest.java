package com.hanahearing_mobile.myhearing.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing_mobile.myhearing.dto.response.InsuranceClaimDetailRow;
import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;

class MyHearingClaimAssemblerTest {

	@Test
	void assemble_buildsTimelineAndChecklistFromInsuranceRow() {
		InsuranceClaimDetailRow row = new InsuranceClaimDetailRow();
		row.setSaleId(10L);
		row.setSaleDate(LocalDate.of(2026, 10, 5));
		row.setFranchiseName("하나히어링 강남센터");
		row.setManufacturerName("리사운드");
		row.setProductName("키 4");
		row.setPrescription("C");
		row.setHasHearingTestFile(true);
		row.setHasStandardContractFile(true);
		row.setHasPaymentClaimFile(false);
		row.setSubmitDt1(LocalDate.of(2026, 11, 6));
		row.setSubmitChecked4("N");
		row.setDelegateAmount(1_179_000L);

		var response = MyHearingClaimAssembler.assemble(
				row, List.of(), null, LocalDate.of(2026, 12, 1));

		assertThat(response.isHasSubsidyTarget()).isTrue();
		assertThat(response.getSummary().getSupportLimitEndDate())
				.isEqualTo(LocalDate.of(2031, 10, 5));
		assertThat(response.getTimeline()).hasSize(5);
		assertThat(response.getTimeline().get(3).getStatus()).isEqualTo("active");
		assertThat(response.getChecklistSummary().getTotalCount()).isEqualTo(7);
		assertThat(response.getChecklistSummary().getReadyCount()).isEqualTo(4);
	}

	@Test
	void assemble_returnsEmptyWhenNoSubsidyDocument() {
		var response = MyHearingClaimAssembler.assemble(
				null, List.of(), null, LocalDate.now());

		assertThat(response.isHasSubsidyTarget()).isFalse();
		assertThat(response.getTimeline()).isEmpty();
	}
}
