package com.hanahearing.customer.service;


import com.hanahearing.call.history.mapper.CallHistoryCustomerPhoneNumberMapper;
import com.hanahearing.customer.dto.merge.CustomerDuplicateGroup;
import com.hanahearing.customer.dto.merge.CustomerDuplicateReq;
import com.hanahearing.customer.dto.merge.CustomerDuplicateInfoRes;
import com.hanahearing.customer.dto.merge.CustomerDuplicateRes;
import com.hanahearing.customer.mapper.CustomerMergeMapper;
import com.hanahearing.domain.Customer;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import com.hanahearing.exception.CommonException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Service
@RequiredArgsConstructor
public class CustomerMergeService {

		private final CustomerMergeMapper customerMergeMapper;
		private final CallHistoryCustomerPhoneNumberMapper callHistoryCustomerPhoneNumberMapper;




	public CustomerDuplicateRes findDuplicateCustomers(CustomerDuplicateReq req) {
		List<CustomerDuplicateInfoRes> list = customerMergeMapper.selectDuplicateCustomers(req);

		// groupKey 기준으로 그룹핑 + customerId 중복 제거
		Map<String, LinkedHashMap<Long, CustomerDuplicateInfoRes>> grouped = new LinkedHashMap<>();

		for (CustomerDuplicateInfoRes item : list) {
			String groupKey = item.getGroupKey();
			grouped
					.computeIfAbsent(groupKey, k -> new LinkedHashMap<>())
					.putIfAbsent(item.getCustomerId(), item);
		}

		// 전체 groupKey 그룹 리스트 생성
		List<CustomerDuplicateGroup> allGroups = new ArrayList<>();
		for (Map.Entry<String, LinkedHashMap<Long, CustomerDuplicateInfoRes>> entry : grouped.entrySet()) {
			CustomerDuplicateGroup group = new CustomerDuplicateGroup();
			group.setGroupKey(entry.getKey());
			group.setCustomers(new ArrayList<>(entry.getValue().values()));
			allGroups.add(group);
		}

		// 페이징 처리
		int offset = req.getOffset();
		int limit = req.getLimit();

		List<CustomerDuplicateGroup> paginated = Collections.emptyList();
		if (offset < allGroups.size()) {
			int toIndex = Math.min(offset + limit, allGroups.size());
			paginated = allGroups.subList(offset, toIndex);
		}

		// 응답 생성
		CustomerDuplicateRes response = new CustomerDuplicateRes();
		response.setTotalCount(allGroups.size());
		response.setResult(paginated);

		return response;
	}





	@Transactional
	public void mergeCustomers(Long representativeId, List<Long> targetIds) {
		List<Long> mergeTargets = targetIds.stream()
				.filter(id -> !id.equals(representativeId))
				.collect(Collectors.toList());

		for (Long oldId : mergeTargets) {
			// 연관 테이블의 FK 업데이트 (일단 예시로 파일만)
			customerMergeMapper.updateAssistiveDeviceClaimFileCustomerIdByMerge(oldId, representativeId);
			customerMergeMapper.updateAudiogramCustomerIdByMerge(oldId, representativeId);

//			List<Integer> ids = callHistoryCustomerPhoneNumberMapper.selectByCustomerId(oldId);
//			for (long id : ids) {
//				customerMergeMapper.updateCallHistoryCustomerCustomerIdByMerge(oldId, representativeId, id);
//			}
			customerMergeMapper.updateConsultationCustomerIdByMerge(oldId, representativeId);
			customerMergeMapper.updateCustomerAddressCustomerIdByMerge(oldId, representativeId);
			customerMergeMapper.updateCustomerExtraInfoCustomerIdByMerge(oldId, representativeId);
			customerMergeMapper.updateCustomerFileCustomerIdByMerge(oldId, representativeId);
			customerMergeMapper.updateCustomerHearingAidCustomerIdByMerge(oldId, representativeId);
			customerMergeMapper.updateCustomerPhoneNumberCustomerIdByMerge(oldId, representativeId);
			customerMergeMapper.updateCustomerTermsAgreementCustomerIdByMerge(oldId, representativeId);
			customerMergeMapper.updateExperienceCustomerIdByMerge(oldId, representativeId);
			customerMergeMapper.updateHearingAidFittingBenefitClaimFileCustomerIdByMerge(oldId, representativeId);
//			customerMergeMapper.updateInsuranceAccessoryCustomerIdByMerge(oldId, representativeId);
//			customerMergeMapper.updateInsuranceDeviceCustomerIdByMerge(oldId, representativeId);
			customerMergeMapper.updateRepairCustomerIdByMerge(oldId, representativeId);
			customerMergeMapper.updateReserveCustomerIdByMerge(oldId, representativeId);
			customerMergeMapper.updateSaleCustomerIdByMerge(oldId, representativeId);
		}

		// 병합 대상 고객 비활성화 처리

		mergeTargets.forEach(id -> customerMergeMapper.deactivateCustomer(id));

		// 대표 remarks에 병합 내역 남기기
		String remarkText = buildMergeRemark(representativeId, mergeTargets);
		Customer rep = customerMergeMapper.selectById(representativeId);
		String updatedRemarks = Optional.ofNullable(rep.getRemarks()).orElse("") + "\n" + remarkText;
		customerMergeMapper.updateRemarks(representativeId, updatedRemarks);
	}

	private String buildMergeRemark(Long representativeId, List<Long> mergedIds) {
		String today = LocalDate.now().toString();
		String merged = mergedIds.stream()
				.map(String::valueOf)
				.collect(Collectors.joining(", "));
		return String.format("[%s] 고객 병합: 통합된 고객 ID = [%s], 대표 ID = %d",
				today, merged, representativeId);
	}




}
