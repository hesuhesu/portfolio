package com.hanahearing.newstatistics.service;

import com.hanahearing.domain.NewStatisticsPlatform;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.newstatistics.dto.model.NewStatisticsPlatformItem;
import com.hanahearing.newstatistics.dto.request.GetNewStatisticsPlatformReq;
import com.hanahearing.newstatistics.dto.request.InsertNewStatisticsPlatformReq;
import com.hanahearing.newstatistics.dto.request.UpdateNewStatisticsPlatformReq;
import com.hanahearing.newstatistics.dto.response.GetNewStatisticsPlatformRes;
import com.hanahearing.newstatistics.mapper.NewStatisticsPlatformMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class NewStatisticsPlatformService {

	private final NewStatisticsPlatformMapper newStatisticsPlatformMapper;

	@Transactional
	public Long insertPlatform(InsertNewStatisticsPlatformReq req) {
		log.info("플랫폼 등록 시작 - channelId: {}, name: {}",
				req.getNewStatisticsChannelId(), req.getName());

		NewStatisticsPlatform platform = NewStatisticsPlatform.builder()
				.newStatisticsChannelId(req.getNewStatisticsChannelId())
				.name(req.getName())
				.build();

		newStatisticsPlatformMapper.insertPlatform(platform);

		log.info("플랫폼 등록 완료 - platformId: {}",
				platform.getNewStatisticsPlatformId());
		return platform.getNewStatisticsPlatformId();
	}

	@Transactional(readOnly = true)
	public GetNewStatisticsPlatformRes getPlatformList(
			GetNewStatisticsPlatformReq req) {
		log.info("플랫폼 목록 조회 시작 - channelId: {}",
				req.getChannelId());

		List<NewStatisticsPlatformItem> list =
				newStatisticsPlatformMapper.selectPlatformList(req);

		log.info("플랫폼 목록 조회 완료 - 결과 수: {}", list.size());
		return GetNewStatisticsPlatformRes.builder()
				.list(list)
				.total((long) list.size())
				.build();
	}

	@Transactional(readOnly = true)
	public NewStatisticsPlatformItem getPlatform(Long platformId) {
		log.info("플랫폼 상세 조회 시작 - platformId: {}", platformId);

		NewStatisticsPlatformItem platform =
				newStatisticsPlatformMapper.selectPlatform(platformId);

		if (platform == null) {
			throw new CommonException(
					ExceptionCode.NOT_FOUND_NEW_STATISTICS_PLATFORM);
		}

		log.info("플랫폼 상세 조회 완료 - platformId: {}", platformId);
		return platform;
	}

	@Transactional
	public void updatePlatform(Long platformId,
			UpdateNewStatisticsPlatformReq req) {
		log.info("플랫폼 수정 시작 - platformId: {}", platformId);

		NewStatisticsPlatformItem existing =
				newStatisticsPlatformMapper.selectPlatform(platformId);
		if (existing == null) {
			throw new CommonException(
					ExceptionCode.NOT_FOUND_NEW_STATISTICS_PLATFORM);
		}

		NewStatisticsPlatform platform = NewStatisticsPlatform.builder()
				.newStatisticsPlatformId(platformId)
				.newStatisticsChannelId(req.getNewStatisticsChannelId())
				.name(req.getName())
				.build();

		newStatisticsPlatformMapper.updatePlatform(platform);

		log.info("플랫폼 수정 완료 - platformId: {}", platformId);
	}

	@Transactional
	public void deletePlatform(Long platformId) {
		log.info("플랫폼 삭제 시작 - platformId: {}", platformId);

		NewStatisticsPlatformItem existing =
				newStatisticsPlatformMapper.selectPlatform(platformId);
		if (existing == null) {
			throw new CommonException(
					ExceptionCode.NOT_FOUND_NEW_STATISTICS_PLATFORM);
		}

		newStatisticsPlatformMapper.deletePlatform(platformId);

		log.info("플랫폼 삭제 완료 - platformId: {}", platformId);
	}
}
