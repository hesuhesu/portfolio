package com.hanahearing.customer.service.callai.support;

import com.hanahearing.call.history.dto.res.CallHistoryPhoneNumberListRes;
import com.hanahearing.call.support.CallHistoryCustomerPhoneLookup;
import com.hanahearing.call.support.CallLegResolver;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.domain.CustomerPhoneNumber;
import com.hanahearing.domain.Franchise;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** pending 상세 — 통화 leg 해석 후 가맹점 내 고객 후보 조회 */
@Component
@RequiredArgsConstructor
public class CallAiCandidateCustomerFinder {

	private final FranchiseMapper franchiseMapper;
	private final CallLegResolver callLegResolver;
	private final CallHistoryCustomerPhoneLookup customerPhoneLookup;

	/** 가맹점 소속·전화번호 일치 고객 연락처만 반환 (타 가맹점 동일 번호 제외) */
	public List<CustomerPhoneNumber> findPhoneNumbersInFranchise(Long franchiseId, String phoneNumber) {
		if (franchiseId == null) {
			return List.of();
		}
		return customerPhoneLookup.listCustomerPhoneNumbersByPhoneAndFranchise(
				phoneNumber, franchiseId.intValue());
	}

	/** 요청 가맹점 범위에서 고객 leg 번호로 후보를 찾는다. */
	public List<CallHistoryPhoneNumberListRes> findCandidates(RequestRow request) {
		Franchise franchise = franchiseMapper.getFranchiseDetail(request.getFranchiseId().intValue());
		String customerPhoneLeg = callLegResolver.resolveCustomerPhoneLeg(
				request.getCaller(), request.getCallee(), franchise);
		LinkedHashMap<Integer, CallHistoryPhoneNumberListRes> candidateMap = new LinkedHashMap<>();
		appendCandidateCustomers(candidateMap, customerPhoneLeg, request.getFranchiseId());
		return new ArrayList<>(candidateMap.values());
	}

	private void appendCandidateCustomers(
			LinkedHashMap<Integer, CallHistoryPhoneNumberListRes> candidateMap, String phoneNumber,
			Long franchiseId) {
		for (CallHistoryPhoneNumberListRes candidate : customerPhoneLookup.listByPhoneAndFranchise(
				phoneNumber, franchiseId.intValue())) {
			candidateMap.put(candidate.getCustomerPhoneNumberId(), candidate);
		}
	}
}
