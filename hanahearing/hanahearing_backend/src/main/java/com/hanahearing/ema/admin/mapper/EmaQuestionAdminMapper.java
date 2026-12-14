package com.hanahearing.ema.admin.mapper;

import com.hanahearing.ema.admin.dto.request.EmaQuestionCreateRequest;
import com.hanahearing.ema.admin.dto.request.EmaQuestionListRequest;
import com.hanahearing.ema.admin.dto.request.EmaQuestionUpdateRequest;
import com.hanahearing.ema.admin.dto.response.EmaQuestionDetailResponse;
import com.hanahearing.ema.admin.dto.response.EmaQuestionResponse;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface EmaQuestionAdminMapper {

	List<EmaQuestionResponse> searchQuestions(EmaQuestionListRequest request);

	int countQuestions(EmaQuestionListRequest request);

	EmaQuestionDetailResponse selectQuestionById(Long id);

	boolean existsByCode(String code);

	void insertQuestion(EmaQuestionCreateRequest request);

	void updateQuestion(Long id, EmaQuestionUpdateRequest request);

	void updateIsActive(Long id, Boolean isActive);

	void clearStartQuestion();

	boolean isReferencedInBranch(Long emaQuestionId);
}
