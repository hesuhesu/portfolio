package com.hanahearing.ema.admin.mapper;

import com.hanahearing.ema.admin.dto.request.PointSettingBulkUpdateRequest;
import com.hanahearing.ema.admin.dto.request.PointSettingUpdateRequest;
import com.hanahearing.ema.admin.dto.response.PointSettingResponse;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface EmaPointSettingAdminMapper {

	List<PointSettingResponse> findAll();

	PointSettingResponse findByPolicyName(String policyName);

	void updateValue(String policyName, PointSettingUpdateRequest request);

	List<PointSettingResponse> findByPolicyNames(@Param("policyNames") List<String> policyNames);

	int updateValues(@Param("items") List<PointSettingBulkUpdateRequest.PointSettingItem> items);
}
