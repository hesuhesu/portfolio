package com.hanahearing.call.history.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.call.history.dto.req.CallHistoryAddReq;
import com.hanahearing.call.history.dto.res.CallHistoryAddRes;
import com.hanahearing.call.history.dto.res.CallHistoryCustomerInfoRes;
import com.hanahearing.call.history.dto.res.CallHistoryPhoneNumberListRes;
import com.hanahearing.call.history.mapper.CallHistoryCustomerPhoneNumberMapper;
import com.hanahearing.call.history.mapper.CallHistoryMapper;
import com.hanahearing.call.support.CallHistoryCustomerPhoneLookup;
import com.hanahearing.call.support.CallLegResolver;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.domain.CallHistory;
import com.hanahearing.domain.CallHistoryCustomerPhoneNumber;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.enums.CallStatus;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/** 다PC POST 시 franchise·고객 매핑 enrich */
@ExtendWith(MockitoExtension.class)
@DisplayName("CallHistoryService enrich")
class CallHistoryServiceEnrichTest {

	private static final String EVENT_ID = "call_260807154101394679";
	private static final String CUSTOMER_TEL = "18007435";
	private static final String GANGNAM_TEL = "0232889305";
	private static final int GANGNAM_ID = 2;
	private static final int HQ_FRANCHISE_ID = 1;
	private static final int CALL_HISTORY_ID = 14974;
	private static final int MAPPING_ID = 9001;
	private static final int CUSTOMER_PHONE_NUMBER_ID = 34772;

	@Mock
	private CallHistoryMapper callHistoryMapper;
	@Mock
	private CustomerMapper customerMapper;
	@Mock
	private CallHistoryCustomerPhoneNumberMapper callHistoryCustomerPhoneNumberMapper;
	@Mock
	private CallLegResolver callLegResolver;
	@Mock
	private CallHistoryCustomerPhoneLookup customerPhoneLookup;

	@InjectMocks
	private CallHistoryService callHistoryService;

	@Test
	@DisplayName("기존 franchise NULL + tel 매칭 → franchise 채움·고객 매핑 backfill·phoneNumberInfo")
	void existingNullFranchise_enrichesFranchiseAndCustomerMapping() {
		CallHistory existing = CallHistory.builder()
			.callHistoryId(CALL_HISTORY_ID)
			.eventId(EVENT_ID)
			.phoneNumber(CUSTOMER_TEL)
			.callStatus(CallStatus.RECEIVE_WAITING)
			.franchiseId(null)
			.build();
		CallHistory enriched = CallHistory.builder()
			.callHistoryId(CALL_HISTORY_ID)
			.eventId(EVENT_ID)
			.phoneNumber(CUSTOMER_TEL)
			.callStatus(CallStatus.RECEIVE_ING)
			.franchiseId(GANGNAM_ID)
			.build();
		CallHistoryCustomerPhoneNumber mapping = CallHistoryCustomerPhoneNumber.builder()
			.callHistoryCustomerPhoneNumberId(MAPPING_ID)
			.callHistoryId(CALL_HISTORY_ID)
			.customerPhoneNumberId(null)
			.build();
		Franchise gangnam = gangnamFranchise();
		CallHistoryPhoneNumberListRes phoneInfo = phoneInfoRes();

		when(callHistoryMapper.selectByPhoneNumberAndEventId(CUSTOMER_TEL, EVENT_ID))
			.thenReturn(existing, existing, enriched, enriched);
		when(callLegResolver.findFranchiseByCallLegs(CUSTOMER_TEL, GANGNAM_TEL))
			.thenReturn(Optional.of(gangnam));
		when(callLegResolver.resolveCustomerPhoneLeg(CUSTOMER_TEL, GANGNAM_TEL, gangnam))
			.thenReturn(CUSTOMER_TEL);
		when(callHistoryMapper.updateCallHistory(any())).thenReturn(1);
		when(callHistoryMapper.updateFranchiseIdIfNull(CALL_HISTORY_ID, GANGNAM_ID)).thenReturn(1);
		when(callHistoryCustomerPhoneNumberMapper.selectByEventId(EVENT_ID, CALL_HISTORY_ID))
			.thenReturn(mapping, mapping);
		when(customerPhoneLookup.priorCustomerPhoneNumberId(CUSTOMER_TEL, GANGNAM_ID))
			.thenReturn(Optional.of(CUSTOMER_PHONE_NUMBER_ID));
		when(callHistoryCustomerPhoneNumberMapper.updateCustomerPhoneNumberId(
			MAPPING_ID, CUSTOMER_PHONE_NUMBER_ID)).thenReturn(1);
		when(customerPhoneLookup.resolvePhoneNumberInfo(CUSTOMER_TEL, GANGNAM_ID))
			.thenReturn(List.of(phoneInfo));

		CallHistoryAddRes res = callHistoryService.setCallHistory(CallHistoryAddReq.builder()
			.phoneNumber(CUSTOMER_TEL)
			.franchisePhoneNumber(GANGNAM_TEL)
			.franchiseId(HQ_FRANCHISE_ID)
			.callStatus(CallStatus.RECEIVE_ING)
			.eventId(EVENT_ID)
			.build());

		assertThat(res.getFranchiseId()).isEqualTo(GANGNAM_ID);
		assertThat(res.getFranchiseTxt()).isEqualTo("강남센터");
		assertThat(res.getPhoneNumberInfo()).hasSize(1);
		assertThat(res.getCallHistoryCustomerPhoneNumberId()).isEqualTo(MAPPING_ID);
		verify(callHistoryMapper).updateFranchiseIdIfNull(CALL_HISTORY_ID, GANGNAM_ID);
		verify(callHistoryCustomerPhoneNumberMapper)
			.updateCustomerPhoneNumberId(MAPPING_ID, CUSTOMER_PHONE_NUMBER_ID);
	}

	@Test
	@DisplayName("이미 customer_phone_number_id 있으면 updateCustomerPhoneNumberId 미호출")
	void alreadyLinkedMapping_doesNotUpdateCustomerPhoneNumberId() {
		CallHistory existing = CallHistory.builder()
			.callHistoryId(CALL_HISTORY_ID)
			.eventId(EVENT_ID)
			.phoneNumber(CUSTOMER_TEL)
			.callStatus(CallStatus.RECEIVE_ING)
			.franchiseId(GANGNAM_ID)
			.build();
		CallHistoryCustomerPhoneNumber mapping = CallHistoryCustomerPhoneNumber.builder()
			.callHistoryCustomerPhoneNumberId(MAPPING_ID)
			.callHistoryId(CALL_HISTORY_ID)
			.customerPhoneNumberId(CUSTOMER_PHONE_NUMBER_ID)
			.build();
		Franchise gangnam = gangnamFranchise();

		when(callHistoryMapper.selectByPhoneNumberAndEventId(CUSTOMER_TEL, EVENT_ID))
			.thenReturn(existing, existing);
		when(callLegResolver.findFranchiseByCallLegs(CUSTOMER_TEL, GANGNAM_TEL))
			.thenReturn(Optional.of(gangnam));
		when(callLegResolver.resolveCustomerPhoneLeg(CUSTOMER_TEL, GANGNAM_TEL, gangnam))
			.thenReturn(CUSTOMER_TEL);
		when(callHistoryMapper.updateCallHistory(any())).thenReturn(1);
		when(callHistoryCustomerPhoneNumberMapper.selectByEventId(EVENT_ID, CALL_HISTORY_ID))
			.thenReturn(mapping, mapping);
		when(customerPhoneLookup.resolvePhoneNumberInfo(CUSTOMER_TEL, GANGNAM_ID))
			.thenReturn(List.of(phoneInfoRes()));

		callHistoryService.setCallHistory(CallHistoryAddReq.builder()
			.phoneNumber(CUSTOMER_TEL)
			.franchisePhoneNumber(GANGNAM_TEL)
			.franchiseId(GANGNAM_ID)
			.callStatus(CallStatus.RECEIVE_ING)
			.eventId(EVENT_ID)
			.build());

		verify(callHistoryMapper, never()).updateFranchiseIdIfNull(any(), any());
		verify(callHistoryCustomerPhoneNumberMapper, never())
			.updateCustomerPhoneNumberId(any(), any());
		verify(customerPhoneLookup, never()).priorCustomerPhoneNumberId(any(), any());
	}

	@Test
	@DisplayName("가맹 미확정 시 요청 franchiseId로만 lookup (번호-only 조회 없음)")
	void franchiseUnresolved_usesRequestFranchiseIdForLookup() {
		CallHistory existing = CallHistory.builder()
			.callHistoryId(CALL_HISTORY_ID)
			.eventId(EVENT_ID)
			.phoneNumber(CUSTOMER_TEL)
			.callStatus(CallStatus.RECEIVE_WAITING)
			.franchiseId(null)
			.build();
		CallHistoryCustomerPhoneNumber mapping = CallHistoryCustomerPhoneNumber.builder()
			.callHistoryCustomerPhoneNumberId(MAPPING_ID)
			.callHistoryId(CALL_HISTORY_ID)
			.customerPhoneNumberId(null)
			.build();

		when(callHistoryMapper.selectByPhoneNumberAndEventId(CUSTOMER_TEL, EVENT_ID))
			.thenReturn(existing, existing);
		when(callLegResolver.findFranchiseByCallLegs(eq(CUSTOMER_TEL), eq(null)))
			.thenReturn(Optional.empty());
		when(callHistoryMapper.updateCallHistory(any())).thenReturn(1);
		when(callHistoryCustomerPhoneNumberMapper.selectByEventId(EVENT_ID, CALL_HISTORY_ID))
			.thenReturn(mapping, mapping);
		when(customerPhoneLookup.priorCustomerPhoneNumberId(CUSTOMER_TEL, HQ_FRANCHISE_ID))
			.thenReturn(Optional.empty());
		when(customerPhoneLookup.resolvePhoneNumberInfo(CUSTOMER_TEL, HQ_FRANCHISE_ID))
			.thenReturn(List.of());

		CallHistoryAddRes res = callHistoryService.setCallHistory(CallHistoryAddReq.builder()
			.phoneNumber(CUSTOMER_TEL)
			.franchisePhoneNumber(null)
			.franchiseId(HQ_FRANCHISE_ID)
			.callStatus(CallStatus.RECEIVE_WAITING)
			.eventId(EVENT_ID)
			.build());

		assertThat(res.getFranchiseId()).isNull();
		assertThat(res.getPhoneNumberInfo()).isEmpty();
		verify(callHistoryMapper, never()).updateFranchiseIdIfNull(any(), any());
		verify(customerPhoneLookup).resolvePhoneNumberInfo(CUSTOMER_TEL, HQ_FRANCHISE_ID);
		verify(customerPhoneLookup, never()).resolvePhoneNumberInfo(eq(CUSTOMER_TEL), eq(null));
	}

	@Test
	@DisplayName("leg 가맹≠요청 가맹이고 phoneInfo 비면 caller+요청가맹으로 재조회")
	void emptyLookup_fallsBackToRequestFranchiseAndCaller() {
		CallHistory existing = CallHistory.builder()
			.callHistoryId(CALL_HISTORY_ID)
			.eventId(EVENT_ID)
			.phoneNumber(CUSTOMER_TEL)
			.callStatus(CallStatus.RECEIVE_WAITING)
			.franchiseId(HQ_FRANCHISE_ID)
			.build();
		CallHistoryCustomerPhoneNumber mapping = CallHistoryCustomerPhoneNumber.builder()
			.callHistoryCustomerPhoneNumberId(MAPPING_ID)
			.callHistoryId(CALL_HISTORY_ID)
			.customerPhoneNumberId(null)
			.build();
		Franchise hq = new Franchise();
		hq.setFranchiseId(HQ_FRANCHISE_ID);
		hq.setCenterName("본부");
		hq.setFranchiseTel(CUSTOMER_TEL);

		when(callHistoryMapper.selectByPhoneNumberAndEventId(CUSTOMER_TEL, EVENT_ID))
			.thenReturn(existing, existing);
		when(callLegResolver.findFranchiseByCallLegs(CUSTOMER_TEL, GANGNAM_TEL))
			.thenReturn(Optional.of(hq));
		when(callLegResolver.resolveCustomerPhoneLeg(CUSTOMER_TEL, GANGNAM_TEL, hq))
			.thenReturn(GANGNAM_TEL);
		when(callHistoryMapper.updateCallHistory(any())).thenReturn(1);
		when(callHistoryCustomerPhoneNumberMapper.selectByEventId(EVENT_ID, CALL_HISTORY_ID))
			.thenReturn(mapping, mapping);
		when(customerPhoneLookup.resolvePhoneNumberInfo(GANGNAM_TEL, HQ_FRANCHISE_ID))
			.thenReturn(List.of());
		when(customerPhoneLookup.resolvePhoneNumberInfo(CUSTOMER_TEL, GANGNAM_ID))
			.thenReturn(List.of(phoneInfoRes()));

		CallHistoryAddRes res = callHistoryService.setCallHistory(CallHistoryAddReq.builder()
			.phoneNumber(CUSTOMER_TEL)
			.franchisePhoneNumber(GANGNAM_TEL)
			.franchiseId(GANGNAM_ID)
			.callStatus(CallStatus.RECEIVE_WAITING)
			.eventId(EVENT_ID)
			.build());

		assertThat(res.getPhoneNumberInfo()).hasSize(1);
		verify(customerPhoneLookup).resolvePhoneNumberInfo(CUSTOMER_TEL, GANGNAM_ID);
	}

	private static Franchise gangnamFranchise() {
		Franchise franchise = new Franchise();
		franchise.setFranchiseId(GANGNAM_ID);
		franchise.setCenterName("강남센터");
		franchise.setFranchiseTel(GANGNAM_TEL);
		return franchise;
	}

	private static CallHistoryPhoneNumberListRes phoneInfoRes() {
		CallHistoryPhoneNumberListRes res = new CallHistoryPhoneNumberListRes();
		res.setCustomerPhoneNumberId(CUSTOMER_PHONE_NUMBER_ID);
		res.setNumber(CUSTOMER_TEL);
		res.setCustomerInfo(new CallHistoryCustomerInfoRes(30975L, "", "사운드캣"));
		return res;
	}
}
