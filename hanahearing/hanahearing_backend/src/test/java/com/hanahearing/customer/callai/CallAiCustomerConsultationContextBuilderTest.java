package com.hanahearing.customer.callai;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

import com.hanahearing.consultation.dto.model.ConsultationCardData;
import com.hanahearing.consultation.service.ConsultationService;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.service.callai.config.CallAiProperties;
import com.hanahearing.customer.service.callai.support.CallAiCustomerConsultationContextBuilder;
import java.time.LocalDateTime;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class CallAiCustomerConsultationContextBuilderTest {

	@Mock
	private ConsultationService consultationService;

	private CallAiCustomerConsultationContextBuilder builder;

	@BeforeEach
	void setUp() {
		CallAiProperties props = new CallAiProperties();
		props.getConsultationSummary().setMaxCards(2);
		builder = new CallAiCustomerConsultationContextBuilder(consultationService, props);
	}

	@Test
	void buildSummaryText_emptyWhenNoCustomerId() {
		RequestRow row = RequestRow.builder().requestId(1L).customerId(null).franchiseId(10L).build();
		assertThat(builder.buildSummaryText(row)).isEmpty();
	}

	@Test
	void buildSummaryText_includesCardFields() {
		ConsultationCardData card = ConsultationCardData.builder()
				.consultationId(99L)
				.consultationDate(LocalDateTime.of(2026, 3, 1, 10, 0))
				.type1("전화상담")
				.type2("")
				.title("청력 저하")
				.complain("<p>귀가 멍</p>")
				.action("안내")
				.record("")
				.plan("")
				.hearingAidInfoList(List.of())
				.build();
		when(consultationService.getConsultationForCustomerMiddleCard(any())).thenReturn(List.of(card));

		RequestRow row = RequestRow.builder()
				.requestId(5L)
				.customerId(100L)
				.franchiseId(10L)
				.build();

		String text = builder.buildSummaryText(row);
		assertThat(text).contains("[카드 1]");
		assertThat(text).contains("전화상담");
		assertThat(text).contains("청력");
		assertThat(text).contains("귀가 멍");
		assertThat(text).contains("C:");
	}
}
