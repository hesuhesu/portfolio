package com.hanahearing.ema.admin.service;

import com.hanahearing.ema.admin.dto.request.PointSettingBulkUpdateRequest;
import com.hanahearing.ema.admin.dto.request.PointSettingUpdateRequest;
import com.hanahearing.ema.admin.dto.response.PointSettingResponse;
import com.hanahearing.ema.admin.mapper.EmaPointSettingAdminMapper;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmaPointSettingAdminService {

	private final EmaPointSettingAdminMapper mapper;

	public List<PointSettingResponse> getAll() {
		return mapper.findAll();
	}

	@Transactional
	public PointSettingResponse updateValue(String policyName, PointSettingUpdateRequest request) {
		log.info("적립금 금액 수정 - policyName: {}, value: {}", policyName, request.getValue());

		PointSettingResponse existing = mapper.findByPolicyName(policyName);
		if (existing == null) {
			throw new CommonException(ExceptionCode.POINT_SETTING_NOT_FOUND);
		}

		mapper.updateValue(policyName, request);

		return mapper.findByPolicyName(policyName);
	}

	@Transactional
	public List<PointSettingResponse> updateValues(List<PointSettingBulkUpdateRequest.PointSettingItem> items) {
		log.info("적립금 금액 일괄 수정 - count: {}", items.size());

		List<String> policyNames = items.stream()
				.map(PointSettingBulkUpdateRequest.PointSettingItem::getPolicyName)
				.collect(Collectors.toList());

		List<PointSettingResponse> existingList = mapper.findByPolicyNames(policyNames);

		// 요청한 정책명 중 존재하지 않는 것 체크
		if (existingList.size() != policyNames.size()) {
			Set<String> foundNames = existingList.stream()
					.map(PointSettingResponse::getPolicyName)
					.collect(Collectors.toSet());
			String missing = policyNames.stream()
					.filter(name -> !foundNames.contains(name))
					.collect(Collectors.joining(", "));
			log.warn("존재하지 않는 정책명: {}", missing);
			throw new CommonException(ExceptionCode.POINT_SETTING_NOT_FOUND);
		}

		mapper.updateValues(items);

		return mapper.findByPolicyNames(policyNames);
	}
}
