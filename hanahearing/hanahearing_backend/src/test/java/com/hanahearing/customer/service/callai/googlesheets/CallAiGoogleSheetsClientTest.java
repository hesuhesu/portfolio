package com.hanahearing.customer.service.callai.googlesheets;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

@DisplayName("CallAiGoogleSheetsClient — H열 전화번호")
class CallAiGoogleSheetsClientTest {

	@Test
	@DisplayName("toSheetPhoneCell — formatPhoneNumber + 텍스트 셀 (하이픈·선행 0)")
	void toSheetPhoneCell_formatsWithHyphenAndTextCellPrefix() {
		assertThat(CallAiGoogleSheetsClient.toSheetPhoneCell("01012345678"))
				.isEqualTo("'010-1234-5678");
		assertThat(CallAiGoogleSheetsClient.toSheetPhoneCell("010-1234-5678"))
				.isEqualTo("'010-1234-5678");
	}

	@Test
	@DisplayName("toSheetPhoneCell — 서울 지역번호 하이픈 포맷")
	void toSheetPhoneCell_formatsLandline() {
		assertThat(CallAiGoogleSheetsClient.toSheetPhoneCell("0232889305"))
				.isEqualTo("'02-3288-9305");
	}

	@Test
	@DisplayName("toSheetPhoneCell — 번호 없으면 -")
	void toSheetPhoneCell_dashWhenNoPhone() {
		assertThat(CallAiGoogleSheetsClient.toSheetPhoneCell(null)).isEqualTo("-");
		assertThat(CallAiGoogleSheetsClient.toSheetPhoneCell("")).isEqualTo("-");
		assertThat(CallAiGoogleSheetsClient.toSheetPhoneCell("   ")).isEqualTo("-");
	}
}
