package com.hanahearing.newstatistics.mapper;

import com.hanahearing.domain.NewStatisticsChannel;
import com.hanahearing.newstatistics.dto.model.NewStatisticsChannelItem;
import com.hanahearing.newstatistics.dto.model.NewStatisticsPlatformItem;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface NewStatisticsChannelMapper {

	void insertChannel(NewStatisticsChannel channel);

	List<NewStatisticsChannelItem> selectChannelList();

	NewStatisticsChannelItem selectChannel(
			@Param("channelId") Long channelId);

	void updateChannel(NewStatisticsChannel channel);

	void deleteChannel(@Param("channelId") Long channelId);

	List<NewStatisticsPlatformItem> selectAllPlatforms();
}
