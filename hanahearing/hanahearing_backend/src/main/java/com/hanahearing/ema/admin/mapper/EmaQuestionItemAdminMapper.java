package com.hanahearing.ema.admin.mapper;

import com.hanahearing.ema.admin.dto.request.EmaQuestionItemCreateRequest;
import com.hanahearing.ema.admin.dto.request.EmaQuestionItemUpdateRequest;
import com.hanahearing.ema.admin.dto.response.EmaQuestionItemResponse;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface EmaQuestionItemAdminMapper {

	List<EmaQuestionItemResponse> searchItemsByQuestionId(@Param("emaQuestionId") Long emaQuestionId,
														   @Param("limit") int limit,
														   @Param("offset") int offset);

	int countItemsByQuestionId(@Param("emaQuestionId") Long emaQuestionId);

	EmaQuestionItemResponse selectItemById(@Param("id") Long id);

	void insertItem(@Param("request") EmaQuestionItemCreateRequest request,
					@Param("emaQuestionId") Long emaQuestionId);

	void updateItem(@Param("id") Long id,
					@Param("request") EmaQuestionItemUpdateRequest request);

	void updateIsActive(@Param("id") Long id,
						@Param("isActive") Boolean isActive);

	boolean isReferencedInBranchItem(@Param("emaQuestionItemId") Long emaQuestionItemId);
}
