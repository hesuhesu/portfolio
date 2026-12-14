package com.hanahearing.newstatistics.service;

import com.hanahearing.domain.NewStatisticsChannel;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.newstatistics.dto.model.NewStatisticsChannelItem;
import com.hanahearing.newstatistics.dto.model.NewStatisticsPlatformItem;
import com.hanahearing.newstatistics.dto.request.InsertNewStatisticsChannelReq;
import com.hanahearing.newstatistics.dto.request.UpdateNewStatisticsChannelReq;
import com.hanahearing.newstatistics.dto.response.GetNewStatisticsChannelRes;
import com.hanahearing.newstatistics.dto.response.ChannelWithPlatformsItem;
import com.hanahearing.newstatistics.mapper.NewStatisticsChannelMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class NewStatisticsChannelService {

	private final NewStatisticsChannelMapper newStatisticsChannelMapper;

	@Transactional
	public Long insertChannel(InsertNewStatisticsChannelReq req) {
		log.info("채널 등록 시작 - name: {}", req.getName());

		NewStatisticsChannel channel = NewStatisticsChannel.builder()
				.name(req.getName())
				.build();

		newStatisticsChannelMapper.insertChannel(channel);

		log.info("채널 등록 완료 - channelId: {}",
				channel.getNewStatisticsChannelId());
		return channel.getNewStatisticsChannelId();
	}

	@Transactional(readOnly = true)
	public GetNewStatisticsChannelRes getChannelList() {
		log.info("채널 목록 조회 시작");

		List<NewStatisticsChannelItem> list =
				newStatisticsChannelMapper.selectChannelList();

		log.info("채널 목록 조회 완료 - 결과 수: {}", list.size());
		return GetNewStatisticsChannelRes.builder()
				.list(list)
				.total((long) list.size())
				.build();
	}

	@Transactional(readOnly = true)
	public List<ChannelWithPlatformsItem> getChannelWithPlatforms() {
		log.info("채널별 플랫폼 통합 조회 시작");

		List<NewStatisticsChannelItem> channels =
				newStatisticsChannelMapper.selectChannelList();
		List<NewStatisticsPlatformItem> platforms =
				newStatisticsChannelMapper.selectAllPlatforms();

		// channelId별로 플랫폼 그룹핑
		Map<Long, List<ChannelWithPlatformsItem.PlatformItem>> grouped =
				new LinkedHashMap<>();
		for (NewStatisticsPlatformItem p : platforms) {
			grouped.computeIfAbsent(
					p.getNewStatisticsChannelId(), k -> new ArrayList<>());
			grouped.get(p.getNewStatisticsChannelId())
					.add(ChannelWithPlatformsItem.PlatformItem.builder()
							.platformId(p.getNewStatisticsPlatformId())
							.platformName(p.getName())
							.build());
		}

		List<ChannelWithPlatformsItem> result = new ArrayList<>();
		for (NewStatisticsChannelItem c : channels) {
			result.add(ChannelWithPlatformsItem.builder()
					.channelId(c.getNewStatisticsChannelId())
					.channelName(c.getName())
					.platforms(grouped.getOrDefault(
							c.getNewStatisticsChannelId(),
							List.of()))
					.build());
		}

		log.info("채널별 플랫폼 통합 조회 완료 - 채널 수: {}",
				result.size());
		return result;
	}

	@Transactional(readOnly = true)
	public NewStatisticsChannelItem getChannel(Long channelId) {
		log.info("채널 상세 조회 시작 - channelId: {}", channelId);

		NewStatisticsChannelItem channel =
				newStatisticsChannelMapper.selectChannel(channelId);

		if (channel == null) {
			throw new CommonException(
					ExceptionCode.NOT_FOUND_NEW_STATISTICS_CHANNEL);
		}

		log.info("채널 상세 조회 완료 - channelId: {}", channelId);
		return channel;
	}

	@Transactional
	public void updateChannel(Long channelId,
			UpdateNewStatisticsChannelReq req) {
		log.info("채널 수정 시작 - channelId: {}", channelId);

		NewStatisticsChannelItem existing =
				newStatisticsChannelMapper.selectChannel(channelId);
		if (existing == null) {
			throw new CommonException(
					ExceptionCode.NOT_FOUND_NEW_STATISTICS_CHANNEL);
		}

		NewStatisticsChannel channel = NewStatisticsChannel.builder()
				.newStatisticsChannelId(channelId)
				.name(req.getName())
				.build();

		newStatisticsChannelMapper.updateChannel(channel);

		log.info("채널 수정 완료 - channelId: {}", channelId);
	}

	@Transactional
	public void deleteChannel(Long channelId) {
		log.info("채널 삭제 시작 - channelId: {}", channelId);

		NewStatisticsChannelItem existing =
				newStatisticsChannelMapper.selectChannel(channelId);
		if (existing == null) {
			throw new CommonException(
					ExceptionCode.NOT_FOUND_NEW_STATISTICS_CHANNEL);
		}

		newStatisticsChannelMapper.deleteChannel(channelId);

		log.info("채널 삭제 완료 - channelId: {}", channelId);
	}
}
