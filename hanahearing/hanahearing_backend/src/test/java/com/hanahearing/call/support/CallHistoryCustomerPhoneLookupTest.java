package com.hanahearing.call.support;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.atLeastOnce;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.call.history.dto.res.CallHistoryCustomerInfoRes;
import com.hanahearing.call.history.dto.res.CallHistoryPhoneNumberListRes;
import com.hanahearing.call.history.mapper.CallHistoryCustomerPhoneNumberMapper;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.domain.Customer;
import com.hanahearing.domain.CustomerPhoneNumber;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
@DisplayName("CallHistoryCustomerPhoneLookup")
class CallHistoryCustomerPhoneLookupTest {

	private static final String CUSTOMER_TEL = "01022334455";
	private static final String CUSTOMER_TEL_FORMATTED = "010-2233-4455";
	private static final String FRANCHISE_TEL = "0232889305";
	private static final int FRANCHISE_A = 100;

	@Mock
	private CustomerMapper customerMapper;

	@Mock
	private CallHistoryCustomerPhoneNumberMapper callHistoryCustomerPhoneNumberMapper;

	private CallHistoryCustomerPhoneLookup lookup;

	@BeforeEach
	void setUp() {
		lookup = new CallHistoryCustomerPhoneLookup(customerMapper, callHistoryCustomerPhoneNumberMapper);
	}

	@Test
	@DisplayName("등록 고객 1명 — listByPhoneAndFranchise 1건")
	void registeredSingleCustomer_returnsOneCandidate() {
		CustomerPhoneNumber cpn = customerPhoneNumber(1L, CUSTOMER_TEL, FRANCHISE_A);
		Customer customer = customer(10L, "홍길동");

		when(customerMapper.selectCustomerPhoneNumberListByPhoneNumber(CUSTOMER_TEL, FRANCHISE_A))
				.thenReturn(List.of(cpn));
		when(customerMapper.selectCustomerById(10L)).thenReturn(customer);

		List<CallHistoryPhoneNumberListRes> info =
				lookup.listByPhoneAndFranchise(CUSTOMER_TEL, FRANCHISE_A);

		assertThat(info).hasSize(1);
		assertThat(info.getFirst().getCustomerInfo().getName()).isEqualTo("홍길동");
	}

	@Test
	@DisplayName("매칭 없음 — 빈 목록")
	void noMatch_returnsEmptyList() {
		when(customerMapper.selectCustomerPhoneNumberListByPhoneNumber(CUSTOMER_TEL, FRANCHISE_A))
				.thenReturn(List.of());

		List<CallHistoryPhoneNumberListRes> info =
				lookup.listByPhoneAndFranchise(CUSTOMER_TEL, FRANCHISE_A);

		assertThat(info).isEmpty();
	}

	@Test
	@DisplayName("동일 번호 다중 고객 — 2건")
	void multipleCustomers_returnsTwoCandidates() {
		CustomerPhoneNumber cpn1 = customerPhoneNumber(1L, CUSTOMER_TEL, FRANCHISE_A);
		CustomerPhoneNumber cpn2 = customerPhoneNumber(2L, CUSTOMER_TEL, FRANCHISE_A);
		when(customerMapper.selectCustomerPhoneNumberListByPhoneNumber(CUSTOMER_TEL, FRANCHISE_A))
				.thenReturn(List.of(cpn1, cpn2));
		when(customerMapper.selectCustomerById(10L)).thenReturn(customer(10L, "홍길동"));
		when(customerMapper.selectCustomerById(20L)).thenReturn(customer(20L, "김철수"));

		List<CallHistoryPhoneNumberListRes> info =
				lookup.listByPhoneAndFranchise(CUSTOMER_TEL, FRANCHISE_A);

		assertThat(info).hasSize(2);
	}

	@Test
	@DisplayName("resolvePhoneNumberInfo — 기존 매핑 없으면 고객 DB 조회")
	void resolvePhoneNumberInfo_usesCustomerLookupWhenNoPriorMapping() {
		CustomerPhoneNumber cpn = customerPhoneNumber(1L, CUSTOMER_TEL, FRANCHISE_A);
		Customer customer = customer(10L, "이영희");

		when(callHistoryCustomerPhoneNumberMapper.selectCallHistoryMappingList(
				CUSTOMER_TEL, FRANCHISE_A)).thenReturn(null);
		when(customerMapper.selectCustomerPhoneNumberListByPhoneNumber(CUSTOMER_TEL, FRANCHISE_A))
				.thenReturn(List.of(cpn));
		when(customerMapper.selectCustomerById(10L)).thenReturn(customer);

		List<CallHistoryPhoneNumberListRes> info =
				lookup.resolvePhoneNumberInfo(CUSTOMER_TEL, FRANCHISE_A);

		assertThat(info.getFirst().getCustomerInfo().getName()).isEqualTo("이영희");
		verify(customerMapper).selectCustomerPhoneNumberListByPhoneNumber(
				eq(CUSTOMER_TEL), eq(FRANCHISE_A));
	}

	@Test
	@DisplayName("resolvePhoneNumberInfo — 기존 매핑 있으면 DB 재조회 없이 단일 건 반환")
	void resolvePhoneNumberInfo_returnsExistingMappingWithoutCustomerLookup() {
		CallHistoryPhoneNumberListRes mapped = mappedCustomer("박민수", 30L);

		when(callHistoryCustomerPhoneNumberMapper.selectCallHistoryMappingList(
				CUSTOMER_TEL, FRANCHISE_A)).thenReturn(mapped);

		List<CallHistoryPhoneNumberListRes> info =
				lookup.resolvePhoneNumberInfo(CUSTOMER_TEL, FRANCHISE_A);

		assertThat(info).containsExactly(mapped);
		verify(customerMapper, never()).selectCustomerPhoneNumberListByPhoneNumber(
				eq(CUSTOMER_TEL), eq(FRANCHISE_A));
	}

	@Test
	@DisplayName("priorCustomerPhoneNumberId — 기존 매핑 있을 때만 ID 반환")
	void priorCustomerPhoneNumberId_returnsIdWhenMapped() {
		CallHistoryPhoneNumberListRes mapped = mappedCustomer("박민수", 30L);

		when(callHistoryCustomerPhoneNumberMapper.selectCallHistoryMappingList(
				CUSTOMER_TEL, FRANCHISE_A)).thenReturn(mapped);

		Optional<Integer> id = lookup.priorCustomerPhoneNumberId(CUSTOMER_TEL, FRANCHISE_A);

		assertThat(id).contains(99);
	}

	@Test
	@DisplayName("가맹점 불일치 — 해당 franchiseId로 조회 시 빈 목록")
	void franchiseMismatch_returnsEmptyList() {
		when(callHistoryCustomerPhoneNumberMapper.selectCallHistoryMappingList(
				CUSTOMER_TEL, FRANCHISE_A)).thenReturn(null);
		when(customerMapper.selectCustomerPhoneNumberListByPhoneNumber(CUSTOMER_TEL, FRANCHISE_A))
				.thenReturn(List.of());

		List<CallHistoryPhoneNumberListRes> info =
				lookup.resolvePhoneNumberInfo(CUSTOMER_TEL, FRANCHISE_A);

		assertThat(info).isEmpty();
	}

	@Test
	@DisplayName("입력 번호 정규화 — 하이픈 포함 입력도 digits-only로 조회")
	void phoneFormatNormalization_queriesWithDigitsOnly() {
		CustomerPhoneNumber cpn = customerPhoneNumber(1L, CUSTOMER_TEL, FRANCHISE_A);
		Customer customer = customer(10L, "홍길동");

		when(customerMapper.selectCustomerPhoneNumberListByPhoneNumber(CUSTOMER_TEL, FRANCHISE_A))
				.thenReturn(List.of(cpn));
		when(customerMapper.selectCustomerById(10L)).thenReturn(customer);

		List<CallHistoryPhoneNumberListRes> fromFormatted =
				lookup.listByPhoneAndFranchise(CUSTOMER_TEL_FORMATTED, FRANCHISE_A);
		List<CallHistoryPhoneNumberListRes> fromDigits =
				lookup.listByPhoneAndFranchise(CUSTOMER_TEL, FRANCHISE_A);

		assertThat(fromFormatted).hasSize(1);
		assertThat(fromDigits).hasSize(1);
		verify(customerMapper, atLeastOnce()).selectCustomerPhoneNumberListByPhoneNumber(
				eq(CUSTOMER_TEL), eq(FRANCHISE_A));
	}

	@Test
	@DisplayName("가맹점 회선 번호로 조회 시 고객 번호는 사용하지 않음")
	void lookupUsesGivenPhoneNumberOnly() {
		when(callHistoryCustomerPhoneNumberMapper.selectCallHistoryMappingList(
				FRANCHISE_TEL, FRANCHISE_A)).thenReturn(null);
		when(customerMapper.selectCustomerPhoneNumberListByPhoneNumber(FRANCHISE_TEL, FRANCHISE_A))
				.thenReturn(List.of());

		List<CallHistoryPhoneNumberListRes> info =
				lookup.resolvePhoneNumberInfo(FRANCHISE_TEL, FRANCHISE_A);

		assertThat(info).isEmpty();
		verify(customerMapper).selectCustomerPhoneNumberListByPhoneNumber(
				eq(FRANCHISE_TEL), eq(FRANCHISE_A));
		verify(customerMapper, never()).selectCustomerPhoneNumberListByPhoneNumber(
				eq(CUSTOMER_TEL), eq(FRANCHISE_A));
	}

	private static CustomerPhoneNumber customerPhoneNumber(long cpnId, String number, int franchiseId) {
		return CustomerPhoneNumber.builder()
				.customerPhoneNumberId(cpnId)
				.customerId(cpnId == 1L ? 10L : 20L)
				.phoneType("mobile")
				.number(number)
				.defaultFlag(true)
				.franchiseId(franchiseId)
				.build();
	}

	private static Customer customer(long customerId, String name) {
		Customer customer = new Customer();
		customer.setCustomerId(customerId);
		customer.setName(name);
		return customer;
	}

	private static CallHistoryPhoneNumberListRes mappedCustomer(String name, long customerId) {
		CallHistoryPhoneNumberListRes res = new CallHistoryPhoneNumberListRes();
		res.setCustomerPhoneNumberId(99);
		res.setCustomerInfo(new CallHistoryCustomerInfoRes(customerId, name, ""));
		res.setPhoneType("mobile");
		res.setNumber(CUSTOMER_TEL);
		return res;
	}
}
