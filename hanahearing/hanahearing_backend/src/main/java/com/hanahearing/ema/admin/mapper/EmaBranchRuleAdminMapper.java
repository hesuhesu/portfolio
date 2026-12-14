package com.hanahearing.ema.admin.mapper;

import com.hanahearing.ema.admin.dto.request.EmaBranchRuleCreateRequest;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface EmaBranchRuleAdminMapper {

	List<Map<String, Object>> searchBranchRulesByQuestionId(Long emaQuestionId);

	List<Long> selectConditionItemIds(Long emaQuestionBranchId);

	List<Map<String, Object>> selectConditionItems(Long emaQuestionBranchId);

	boolean existsById(Long emaQuestionBranchId);

	Long selectQuestionIdByBranchId(Long emaQuestionBranchId);

	boolean existsDefaultByQuestionId(Long emaQuestionId);

	void insertBranchRule(EmaBranchRuleCreateRequest request);

	void insertBranchRuleItems(
			@Param("emaQuestionBranchId") Long emaQuestionBranchId,
			@Param("emaQuestionItemIds") List<Long> emaQuestionItemIds
	);

	void updateBranchRule(
			@Param("id") Long id,
			@Param("nextEmaQuestionId") Long nextEmaQuestionId,
			@Param("conditionType") String conditionType,
			@Param("priority") Integer priority,
			@Param("isDefault") Boolean isDefault
	);

	void deleteBranchRuleItems(Long emaQuestionBranchId);

	void deleteBranchRule(Long emaQuestionBranchId);
}
