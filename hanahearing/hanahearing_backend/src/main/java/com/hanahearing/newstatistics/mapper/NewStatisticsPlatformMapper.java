package com.hanahearing.newstatistics.mapper;

import com.hanahearing.domain.NewStatisticsPlatform;
import com.hanahearing.newstatistics.dto.model.NewStatisticsPlatformItem;
import com.hanahearing.newstatistics.dto.request.GetNewStatisticsPlatformReq;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface NewStatisticsPlatformMapper {

	void insertPlatform(NewStatisticsPlatform platform);

	List<NewStatisticsPlatformItem> selectPlatformList(
			GetNewStatisticsPlatformReq req);

	NewStatisticsPlatformItem selectPlatform(
			@Param("platformId") Long platformId);

	void updatePlatform(NewStatisticsPlatform platform);

	void deletePlatform(@Param("platformId") Long platformId);
}
