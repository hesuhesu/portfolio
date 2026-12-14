package com.hanahearing.ema.admin.mapper;

import com.hanahearing.ema.admin.dto.request.StatConfigUpdateRequest;
import com.hanahearing.ema.admin.dto.response.StatConfigResponse;
import com.hanahearing.ema.admin.dto.response.StatDataItemResponse;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface EmaStatConfigAdminMapper {

	List<StatConfigResponse> findAll();

	StatConfigResponse findById(Long statConfigId);

	void update(Long statConfigId, StatConfigUpdateRequest request);

	List<StatDataItemResponse> selectStatDataItems(
			@Param("groupQuestionId") Long groupQuestionId,
			@Param("targetQuestionId") Long targetQuestionId,
			@Param("statType") String statType,
			@Param("yearMonth") String yearMonth);
}
