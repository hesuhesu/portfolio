package com.hanahearing.call.support;

import com.hanahearing.call.history.dto.res.CallHistoryCustomerInfoRes;
import com.hanahearing.call.history.dto.res.CallHistoryPhoneNumberListRes;
import com.hanahearing.call.history.mapper.CallHistoryCustomerPhoneNumberMapper;
import com.hanahearing.common.utils.PhoneNumberUtils;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.domain.Customer;
import com.hanahearing.domain.CustomerPhoneNumber;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** 통화 leg·가맹점 기준 고객 전화 후보·기존 call_history 매핑 조회 */
@Component
@RequiredArgsConstructor
public class CallHistoryCustomerPhoneLookup {

	private final CustomerMapper customerMapper;
	private final CallHistoryCustomerPhoneNumberMapper callHistoryCustomerPhoneNumberMapper;

	/** 가맹점 내 전화번호로 등록된 고객 연락처 엔티티 목록 (DTO 조립 없음) */
	public List<CustomerPhoneNumber> listCustomerPhoneNumbersByPhoneAndFranchise(
			String phoneNumber, Integer franchiseId) {
		String normalizedPhone = normalizePhoneForLookup(phoneNumber);
		if (normalizedPhone == null) {
			return List.of();
		}
		return customerMapper.selectCustomerPhoneNumberListByPhoneNumber(
				normalizedPhone, franchiseId);
	}

	/** 가맹점 내 전화번호로 등록된 고객 연락처 목록 */
	public List<CallHistoryPhoneNumberListRes> listByPhoneAndFranchise(
			String phoneNumber, Integer franchiseId) {
		List<CallHistoryPhoneNumberListRes> resList = new ArrayList<>();
		for (CustomerPhoneNumber cpn : listCustomerPhoneNumbersByPhoneAndFranchise(
				phoneNumber, franchiseId)) {
			Customer customer = customerMapper.selectCustomerById(cpn.getCustomerId());
			if (customer == null) {
				continue;
			}
			CallHistoryPhoneNumberListRes res = new CallHistoryPhoneNumberListRes();
			res.setNumberInfo(cpn);
			res.setCustomerInfo(
					new CallHistoryCustomerInfoRes(customer.getCustomerId(), customer.getName(),
							customer.getAlias()));
			resList.add(res);
		}
		return resList;
	}

	/** call_history_customer_phone_number 기존 매핑 1건 */
	public CallHistoryPhoneNumberListRes findPriorMapping(String phoneNumber, Integer franchiseId) {
		String normalizedPhone = normalizePhoneForLookup(phoneNumber);
		if (normalizedPhone == null || franchiseId == null) {
			return null;
		}
		return callHistoryCustomerPhoneNumberMapper.selectCallHistoryMappingList(
				normalizedPhone, franchiseId);
	}

	/** 드로어 등록/이름 표시용 phoneNumberInfo — 기존 매핑 우선, 없으면 고객 DB 후보 */
	public List<CallHistoryPhoneNumberListRes> resolvePhoneNumberInfo(
			String phoneNumber, Integer franchiseId) {
		CallHistoryPhoneNumberListRes mappingResult = findPriorMapping(phoneNumber, franchiseId);
		if (mappingResult == null) {
			return listByPhoneAndFranchise(phoneNumber, franchiseId);
		}
		return List.of(mappingResult);
	}

	/** 신규 통화 insert 시 자동 연결할 customer_phone_number_id (기존 매핑이 있을 때만) */
	public Optional<Integer> priorCustomerPhoneNumberId(String phoneNumber, Integer franchiseId) {
		CallHistoryPhoneNumberListRes mapping = findPriorMapping(phoneNumber, franchiseId);
		if (mapping == null || mapping.getCustomerPhoneNumberId() == null) {
			return Optional.empty();
		}
		return Optional.of(mapping.getCustomerPhoneNumberId());
	}

	private static String normalizePhoneForLookup(String phoneNumber) {
		return PhoneNumberUtils.normalizeDigitsOnly(phoneNumber);
	}
}
