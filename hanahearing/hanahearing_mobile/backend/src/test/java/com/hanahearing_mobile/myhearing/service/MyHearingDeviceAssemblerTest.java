package com.hanahearing_mobile.myhearing.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing_mobile.myhearing.dto.response.HearingAidDeviceRow;
import com.hanahearing_mobile.myhearing.dto.response.InsuranceSubsidyRow;
import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;

class MyHearingDeviceAssemblerTest {

	@Test
	void toDeviceResponse_보증만료일_구매일플러스개월() {
		HearingAidDeviceRow row = new HearingAidDeviceRow();
		row.setCustomerHearingAidId(1L);
		row.setSide("Rt");
		row.setProductName("Silk IX");
		row.setManufacturerName("시그니아");
		row.setHearingAidTypeName("ITC");
		row.setHearingAidTypeKorName("귓속형");
		row.setPurchaseDate(LocalDate.of(2026, 11, 20));
		row.setWarrantyPeriodMonths(24);
		row.setFranchiseName("강남센터");
		row.setRepairCount(0);
		row.setHasPurchaseContract(true);
		row.setHasDeliveryCertificate(true);

		var response = MyHearingDeviceAssembler.toDeviceResponse(
				row, LocalDate.of(2026, 7, 6));

		assertThat(response.getSideLabel()).isEqualTo("우측 R");
		assertThat(response.getProductDisplayName()).isEqualTo("시그니아 Silk IX");
		assertThat(response.getTypeLabel()).isEqualTo("ITC · 귓속형");
		assertThat(response.getWarrantyExpiresAt()).isEqualTo(LocalDate.of(2028, 11, 20));
		assertThat(response.getWarrantyDaysUntil()).isEqualTo(868L);
	}

	@Test
	void toSubsidySummary_적합관리4단계_진행중() {
		InsuranceSubsidyRow row = new InsuranceSubsidyRow();
		row.setDelegateAmount(1_179_000L);
		row.setSubmitChecked1("Y");
		row.setSubmitChecked2("Y");
		row.setSubmitChecked3("Y");
		row.setSubmitChecked4("N");

		var summary = MyHearingDeviceAssembler.toSubsidySummary(
				row, List.of(), LocalDate.of(2026, 7, 6));

		assertThat(summary.getActiveClaimStep()).isEqualTo(4);
		assertThat(summary.getStatusLabel()).isEqualTo("급여 신청 4단계 진행 중");
		assertThat(summary.getReceivedAmount()).isEqualTo(1_179_000L);
	}
}
