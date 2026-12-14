package com.hanahearing.customer.callai;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ChatbotResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.InquirySheetRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.service.callai.CallAiClassificationStatus;
import com.hanahearing.customer.service.callai.googlesheets.CallAiGoogleSheetsClassificationAppender;
import com.hanahearing.customer.service.callai.googlesheets.CallAiGoogleSheetsClient;
import com.hanahearing.customer.service.callai.googlesheets.CallAiGoogleSheetsEnricher;
import java.util.Optional;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
@DisplayName("CallAiGoogleSheetsClassificationAppender")
class CallAiGoogleSheetsClassificationAppenderTest {

	@Mock
	private CallAiGoogleSheetsEnricher googleSheetsEnricher;

	@Mock
	private CallAiGoogleSheetsClient googleSheetsClient;

	@InjectMocks
	private CallAiGoogleSheetsClassificationAppender appender;

	@Test
	@DisplayName("isConsultation=0 이면 append 하지 않음")
	void tryAppendOnClassification_skipsWhenNotConsultation() {
		RequestRow request = RequestRow.builder()
				.requestId(1L)
				.customerResolutionStatus(CallAiClassificationStatus.RESOLUTION_NEW_CUSTOMER_REQUIRED)
				.caller("01012345678")
				.build();
		ChatbotResponse response = ChatbotResponse.builder()
				.isConsultation(0)
				.inquirySheetRow(InquirySheetRow.builder().customerName("테스트").build())
				.build();

		Optional<Integer> result = appender.tryAppendOnClassification(request, response);

		assertThat(result).isEmpty();
		verify(googleSheetsClient, never()).appendRow(any(), any(), any());
	}

	@Test
	@DisplayName("조건 충족 시 appendRow 호출")
	void tryAppendOnClassification_appendsWhenEligible() {
		RequestRow request = RequestRow.builder()
				.requestId(2L)
				.customerResolutionStatus(CallAiClassificationStatus.RESOLUTION_NEW_CUSTOMER_REQUIRED)
				.caller("01098765432")
				.build();
		InquirySheetRow sheetRow = InquirySheetRow.builder().customerName("신규").build();
		ChatbotResponse response = ChatbotResponse.builder()
				.isConsultation(1)
				.inquirySheetRow(sheetRow)
				.build();
		when(googleSheetsEnricher.resolveCustomerContactPhone(eq(request))).thenReturn("01098765432");
		when(googleSheetsClient.isPhoneAlreadyRegistered(eq("01098765432"))).thenReturn(false);
		when(googleSheetsEnricher.overlayForClassification(eq(request), eq(sheetRow))).thenReturn(sheetRow);
		when(googleSheetsClient.appendRow(eq(sheetRow), eq(request), eq(""))).thenReturn(Optional.of(42));

		Optional<Integer> result = appender.tryAppendOnClassification(request, response);

		assertThat(result).contains(42);
		verify(googleSheetsClient).appendRow(sheetRow, request, "");
	}

	@Test
	@DisplayName("H열 중복이면 append 하지 않음")
	void tryAppendOnClassification_skipsWhenPhoneAlreadyOnSheet() {
		RequestRow request = RequestRow.builder()
				.requestId(3L)
				.customerResolutionStatus(CallAiClassificationStatus.RESOLUTION_NEW_CUSTOMER_REQUIRED)
				.caller("01055556666")
				.build();
		InquirySheetRow sheetRow = InquirySheetRow.builder().customerName("중복").build();
		ChatbotResponse response = ChatbotResponse.builder()
				.isConsultation(1)
				.inquirySheetRow(sheetRow)
				.build();
		when(googleSheetsEnricher.overlayForClassification(eq(request), eq(sheetRow))).thenReturn(sheetRow);
		when(googleSheetsEnricher.resolveCustomerContactPhone(eq(request))).thenReturn("01055556666");
		when(googleSheetsClient.isPhoneAlreadyRegistered(eq("01055556666"))).thenReturn(true);

		Optional<Integer> result = appender.tryAppendOnClassification(request, response);

		assertThat(result).isEmpty();
		verify(googleSheetsClient, never()).appendRow(any(), any(), any());
	}
}
