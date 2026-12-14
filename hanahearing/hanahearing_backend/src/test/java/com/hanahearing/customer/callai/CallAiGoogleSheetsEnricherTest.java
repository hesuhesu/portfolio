package com.hanahearing.customer.callai;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.call.support.CallLegResolver;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.InquirySheetRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.customer.service.callai.googlesheets.CallAiGoogleSheetsEnricher;
import com.hanahearing.domain.Customer;
import com.hanahearing.domain.CustomerAddress;
import com.hanahearing.domain.Franchise;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
@DisplayName("CallAiGoogleSheetsEnricher")
class CallAiGoogleSheetsEnricherTest {

	private static final String FRANCHISE_TEL = "0232889305";
	private static final String CUSTOMER_TEL = "01022334455";

	@Mock
	private CustomerMapper customerMapper;

	@Mock
	private FranchiseMapper franchiseMapper;

	@Mock
	private CallLegResolver callLegResolver;

	private CallAiGoogleSheetsEnricher enricher;

	@BeforeEach
	void setUp() {
		enricher = new CallAiGoogleSheetsEnricher(customerMapper, franchiseMapper, callLegResolver);
	}

	@Test
	@DisplayName("overlayForClassification — H열은 CallLegResolver 고객 leg")
	void overlayForClassification_setsCustomerLegAsContactNumber() {
		RequestRow request = inboundRequest();
		Franchise franchise = franchise();
		when(franchiseMapper.getFranchiseDetail(2)).thenReturn(franchise);
		when(callLegResolver.resolveCustomerPhoneLeg(CUSTOMER_TEL, FRANCHISE_TEL, franchise))
				.thenReturn(CUSTOMER_TEL);
		InquirySheetRow row = InquirySheetRow.builder()
				.contactNumber("010-9999-9999")
				.build();

		enricher.overlayForClassification(request, row);

		assertThat(row.getContactNumber()).isEqualTo(CUSTOMER_TEL);
	}

	@Test
	@DisplayName("resolveCustomerContactPhone — 아웃바운드 시 callee(고객) 반환")
	void resolveCustomerContactPhone_outboundUsesCallee() {
		RequestRow request = outboundRequest();
		Franchise franchise = franchise();
		when(franchiseMapper.getFranchiseDetail(2)).thenReturn(franchise);
		when(callLegResolver.resolveCustomerPhoneLeg(FRANCHISE_TEL, CUSTOMER_TEL, franchise))
				.thenReturn(CUSTOMER_TEL);

		assertThat(enricher.resolveCustomerContactPhone(request)).isEqualTo(CUSTOMER_TEL);
		verify(callLegResolver).resolveCustomerPhoneLeg(FRANCHISE_TEL, CUSTOMER_TEL, franchise);
	}

	@Test
	@DisplayName("overlayForConfirmUpdate — 전사 거주지 있으면 DB 주소로 덮지 않음")
	void overlayForConfirmUpdate_keepsTranscriptResidenceWhenPresent() {
		RequestRow request = inboundRequest();
		Franchise franchise = franchise();
		when(franchiseMapper.getFranchiseDetail(2)).thenReturn(franchise);
		when(callLegResolver.resolveCustomerPhoneLeg(CUSTOMER_TEL, FRANCHISE_TEL, franchise))
				.thenReturn(CUSTOMER_TEL);
		InquirySheetRow row = InquirySheetRow.builder()
				.residence("서울 강남구")
				.build();
		Customer customer = new Customer();
		customer.setName("홍길동");
		when(customerMapper.selectCustomerById(eq(1L))).thenReturn(customer);

		enricher.overlayForConfirmUpdate(row, 1L, request, false, false);

		assertThat(row.getResidence()).isEqualTo("서울 강남구");
		assertThat(row.getCustomerName()).isEqualTo("홍길동");
		assertThat(row.getContactNumber()).isEqualTo(CUSTOMER_TEL);
	}

	@Test
	@DisplayName("overlayForConfirmUpdate — 전사 거주지 없으면 DB 대표 주소")
	void overlayForConfirmUpdate_fillsResidenceFromDbWhenBlank() {
		RequestRow request = inboundRequest();
		Franchise franchise = franchise();
		when(franchiseMapper.getFranchiseDetail(2)).thenReturn(franchise);
		when(callLegResolver.resolveCustomerPhoneLeg(CUSTOMER_TEL, FRANCHISE_TEL, franchise))
				.thenReturn(CUSTOMER_TEL);
		InquirySheetRow row = InquirySheetRow.builder().residence("").build();
		Customer customer = new Customer();
		customer.setName("김철수");
		CustomerAddress address = CustomerAddress.builder()
				.defaultFlag(true)
				.addressType("자택")
				.address("부산 해운대구")
				.build();
		when(customerMapper.selectCustomerById(eq(2L))).thenReturn(customer);
		when(customerMapper.selectCustomerAddressList(eq(2L))).thenReturn(List.of(address));

		enricher.overlayForConfirmUpdate(row, 2L, request, true, true);

		assertThat(row.getResidence()).isEqualTo("자택 부산 해운대구");
		assertThat(row.getHasReservation()).isEqualTo("O");
	}

	private static RequestRow inboundRequest() {
		return RequestRow.builder()
				.franchiseId(2L)
				.caller(CUSTOMER_TEL)
				.callee(FRANCHISE_TEL)
				.build();
	}

	private static RequestRow outboundRequest() {
		return RequestRow.builder()
				.franchiseId(2L)
				.caller(FRANCHISE_TEL)
				.callee(CUSTOMER_TEL)
				.build();
	}

	private static Franchise franchise() {
		Franchise franchise = new Franchise();
		franchise.setFranchiseId(2);
		franchise.setFranchiseTel(FRANCHISE_TEL);
		return franchise;
	}
}
