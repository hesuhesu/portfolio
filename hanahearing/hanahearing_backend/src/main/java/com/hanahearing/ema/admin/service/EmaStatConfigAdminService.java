package com.hanahearing.ema.admin.service;

import com.hanahearing.ema.admin.dto.request.StatConfigUpdateRequest;
import com.hanahearing.ema.admin.dto.response.StatConfigResponse;
import com.hanahearing.ema.admin.dto.response.StatDataItemResponse;
import com.hanahearing.ema.admin.dto.response.StatDataResponse;
import com.hanahearing.ema.admin.mapper.EmaStatConfigAdminMapper;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmaStatConfigAdminService {

	private final EmaStatConfigAdminMapper mapper;

	public List<StatConfigResponse> getAll() {
		return mapper.findAll();
	}

	/**
	 * 월간 통계 데이터 조회
	 * 모든 활성 통계 설정을 순회하며 설정별로 집계 쿼리를 실행
	 */
	public List<StatDataResponse> getStatData(String yearMonth) {
		return mapper.findAll().stream()
				.map(config -> {
					List<StatDataItemResponse> items = mapper.selectStatDataItems(
							config.getGroupQuestionId(),
							config.getTargetQuestionId(),
							config.getStatType(),
							yearMonth);
					return StatDataResponse.builder()
							.statConfigId(config.getStatConfigId())
							.statName(config.getStatName())
							.statType(config.getStatType())
							.items(items)
							.build();
				})
				.toList();
	}

	@Transactional
	public StatConfigResponse update(Long statConfigId, StatConfigUpdateRequest request) {
		log.info("통계 설정 수정 - id: {}, statName: {}, statType: {}, groupQ: {}, targetQ: {}",
				statConfigId, request.getStatName(), request.getStatType(),
				request.getGroupQuestionId(), request.getTargetQuestionId());

		StatConfigResponse existing = mapper.findById(statConfigId);
		if (existing == null) {
			throw new CommonException(ExceptionCode.STAT_CONFIG_NOT_FOUND);
		}

		applyStatTypeConstraints(request);

		mapper.update(statConfigId, request);

		return mapper.findById(statConfigId);
	}

	private void applyStatTypeConstraints(StatConfigUpdateRequest request) {
		String statType = request.getStatType().toUpperCase();

		if ("COUNT".equals(statType)) {
			request.setTargetQuestionId(null);
		} else if ("AVG".equals(statType)) {
			if (request.getTargetQuestionId() == null) {
				throw new CommonException(ExceptionCode.STAT_CONFIG_TARGET_REQUIRED_FOR_AVG);
			}
		}

		if (request.getTargetQuestionId() != null
				&& request.getTargetQuestionId().equals(request.getGroupQuestionId())) {
			throw new CommonException(ExceptionCode.STAT_CONFIG_SAME_QUESTION_NOT_ALLOWED);
		}
	}
}
