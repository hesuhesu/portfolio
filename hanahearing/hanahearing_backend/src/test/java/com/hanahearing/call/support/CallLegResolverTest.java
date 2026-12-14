package com.hanahearing.call.support;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

import com.hanahearing.domain.Franchise;
import com.hanahearing.exception.CommonException;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
@DisplayName("CallLegResolver")
class CallLegResolverTest {

	private static final String FRANCHISE_TEL = "0232889305";
	private static final String CUSTOMER_TEL = "01022334455";

	@Mock
	private FranchiseMapper franchiseMapper;

	private CallLegResolver resolver;

	@BeforeEach
	void setUp() {
		resolver = new CallLegResolver(franchiseMapper);
	}

	@Test
	@DisplayName("인바운드: callee로 가맹점, caller가 고객 leg")
	void inbound_resolvesFranchiseFromCalleeAndCustomerFromCaller() {
		Franchise franchise = franchise(2);
		when(franchiseMapper.selectFranchiseByTel(FRANCHISE_TEL)).thenReturn(franchise);

		assertThat(resolver.findFranchiseByCallLegs(CUSTOMER_TEL, FRANCHISE_TEL))
				.contains(franchise);
		assertThat(resolver.resolveCustomerPhoneLeg(CUSTOMER_TEL, FRANCHISE_TEL, franchise))
				.isEqualTo(CUSTOMER_TEL);
	}

	@Test
	@DisplayName("아웃바운드: callee 미매칭 후 caller로 가맹점, callee가 고객 leg")
	void outbound_resolvesFranchiseFromCallerAndCustomerFromCallee() {
		Franchise franchise = franchise(2);
		when(franchiseMapper.selectFranchiseByTel(CUSTOMER_TEL)).thenReturn(null);
		when(franchiseMapper.selectFranchiseByTel(FRANCHISE_TEL)).thenReturn(franchise);

		assertThat(resolver.findFranchiseByCallLegs(FRANCHISE_TEL, CUSTOMER_TEL))
				.contains(franchise);
		assertThat(resolver.resolveCustomerPhoneLeg(FRANCHISE_TEL, CUSTOMER_TEL, franchise))
				.isEqualTo(CUSTOMER_TEL);
	}

	@Test
	@DisplayName("확정 가맹점으로 고객 leg 해석 시 DB 재조회 없음")
	void resolveCustomerPhoneLeg_doesNotQueryFranchiseMapper() {
		Franchise franchise = franchise(2);

		assertThat(resolver.resolveCustomerPhoneLeg(FRANCHISE_TEL, CUSTOMER_TEL, franchise))
				.isEqualTo(CUSTOMER_TEL);
		verifyNoInteractions(franchiseMapper);
	}

	@Test
	@DisplayName("가맹점 매칭 없으면 requireFranchiseByCallLegs 예외")
	void requireFranchise_throwsWhenNoMatch() {
		when(franchiseMapper.selectFranchiseByTel("01011112222")).thenReturn(null);
		when(franchiseMapper.selectFranchiseByTel("01033334444")).thenReturn(null);

		assertThatThrownBy(() -> resolver.requireFranchiseByCallLegs("01011112222", "01033334444"))
				.isInstanceOf(CommonException.class);
	}

	@Test
	@DisplayName("확정 가맹점과 leg 불일치 시 예외")
	void resolveCustomerPhoneLeg_throwsWhenLegsDoNotMatchFranchise() {
		Franchise franchise = franchise(2);

		assertThatThrownBy(() -> resolver.resolveCustomerPhoneLeg("01011112222", "01033334444", franchise))
				.isInstanceOf(CommonException.class);
	}

	@Test
	@DisplayName("franchise_tel 파이프 다건이면 세그먼트 중 일치 번호로 고객 leg 해석")
	void resolveCustomerPhoneLeg_matchesPipeSeparatedFranchiseTel() {
		Franchise franchise = franchise(2);
		franchise.setFranchiseTel("0232889305|07049231876");

		assertThat(resolver.resolveCustomerPhoneLeg("01072329972", "07049231876", franchise))
				.isEqualTo("01072329972");
	}

	@Test
	@DisplayName("callee·caller 둘 다 매칭되면 callee(착신 가맹) 우선")
	void bothLegsMatch_prefersCallee() {
		Franchise gangnam = franchise(2);
		when(franchiseMapper.selectFranchiseByTel(FRANCHISE_TEL)).thenReturn(gangnam);
		// caller는 조회하지 않음(callee에서 이미 확정)
		assertThat(resolver.findFranchiseByCallLegs(CUSTOMER_TEL, FRANCHISE_TEL))
				.contains(gangnam);
	}

	@Test
	@DisplayName("callee 미매칭 시 caller로 송신 가맹 확정")
	void outbound_fallsBackToCallerWhenCalleeUnmatched() {
		Franchise gangnam = franchise(2);
		when(franchiseMapper.selectFranchiseByTel(CUSTOMER_TEL)).thenReturn(null);
		when(franchiseMapper.selectFranchiseByTel(FRANCHISE_TEL)).thenReturn(gangnam);

		assertThat(resolver.findFranchiseByCallLegs(FRANCHISE_TEL, CUSTOMER_TEL))
				.contains(gangnam);
	}

	@Test
	@DisplayName("franchiseTelContains: 파이프 세그먼트 매칭")
	void franchiseTelContains_pipeSegments() {
		assertThat(CallLegResolver.franchiseTelContains("0232889305|07049231876", "07049231876"))
				.isTrue();
		assertThat(CallLegResolver.franchiseTelContains("0232889305|07049231876", "01072329972"))
				.isFalse();
	}

	private static Franchise franchise(int franchiseId) {
		Franchise franchise = new Franchise();
		franchise.setFranchiseId(franchiseId);
		franchise.setFranchiseTel(FRANCHISE_TEL);
		return franchise;
	}
}
