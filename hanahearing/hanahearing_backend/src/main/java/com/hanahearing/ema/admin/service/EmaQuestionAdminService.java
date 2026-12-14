package com.hanahearing.ema.admin.service;

import com.hanahearing.ema.admin.dto.request.EmaQuestionCreateRequest;
import com.hanahearing.ema.admin.dto.request.EmaQuestionListRequest;
import com.hanahearing.ema.admin.dto.request.EmaQuestionToggleActiveRequest;
import com.hanahearing.ema.admin.dto.request.EmaQuestionUpdateRequest;
import com.hanahearing.ema.admin.dto.response.EmaQuestionDetailResponse;
import com.hanahearing.ema.admin.dto.response.EmaQuestionListResponse;
import com.hanahearing.ema.admin.dto.response.EmaQuestionResponse;
import com.hanahearing.ema.admin.mapper.EmaQuestionAdminMapper;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmaQuestionAdminService {

	private final EmaQuestionAdminMapper mapper;

	public EmaQuestionListResponse getQuestionList(EmaQuestionListRequest request) {
		var list = mapper.searchQuestions(request);
		int totalCount = mapper.countQuestions(request);

		return EmaQuestionListResponse.builder()
				.list(list)
				.totalCount(totalCount)
				.pageNo(request.getPageNo())
				.limit(request.getLimit())
				.build();
	}

	public EmaQuestionDetailResponse getQuestionDetail(Long id) {
		EmaQuestionDetailResponse detail = mapper.selectQuestionById(id);
		if (detail == null) {
			throw new CommonException(ExceptionCode.EMA_QUESTION_NOT_FOUND);
		}
		return detail;
	}

	@Transactional
	public EmaQuestionDetailResponse createQuestion(EmaQuestionCreateRequest request) {
		log.info("EMA 질문 등록 - code: {}", request.getCode());

		// 1. code uniqueness check
		if (mapper.existsByCode(request.getCode())) {
			throw new CommonException(ExceptionCode.EMA_QUESTION_CODE_DUPLICATE);
		}

		// 2. if is_start, clear existing start question
		if (Boolean.TRUE.equals(request.getIsStart())) {
			mapper.clearStartQuestion();
		}

		// 3. insert
		mapper.insertQuestion(request);

		// 4. return detail
		return getQuestionDetail(request.getEmaQuestionId());
	}

	@Transactional
	public EmaQuestionDetailResponse updateQuestion(Long id, EmaQuestionUpdateRequest request) {
		log.info("EMA 질문 수정 - id: {}", id);

		EmaQuestionDetailResponse existing = getQuestionDetail(id);

		// 비활성 질문을 시작질문으로 설정 불가
		if (Boolean.TRUE.equals(request.getIsStart()) && Boolean.FALSE.equals(existing.getIsActive())) {
			throw new CommonException(ExceptionCode.EMA_QUESTION_INACTIVE_CANNOT_START);
		}

		// 시작질문 해제 불가: 기존이 시작질문이고, 변경하려는 값이 false인 경우
		if (Boolean.TRUE.equals(existing.getIsStart()) && Boolean.FALSE.equals(request.getIsStart())) {
			throw new CommonException(ExceptionCode.EMA_QUESTION_DEACTIVATE_START);
		}

		// is_start가 false→true로 변경되는 경우 기존 시작질문 해제
		if (Boolean.TRUE.equals(request.getIsStart()) && !Boolean.TRUE.equals(existing.getIsStart())) {
			mapper.clearStartQuestion();
		}

		mapper.updateQuestion(id, request);

		return getQuestionDetail(id);
	}

	@Transactional
	public EmaQuestionResponse toggleActive(Long id, EmaQuestionToggleActiveRequest request) {
		log.info("EMA 질문 활성/비활성 전환 - id: {}, isActive: {}", id, request.getIsActive());

		EmaQuestionDetailResponse existing = getQuestionDetail(id);

		if (Boolean.FALSE.equals(request.getIsActive())) {
			// 시작질문은 비활성화 불가
			if (Boolean.TRUE.equals(existing.getIsStart())) {
				throw new CommonException(ExceptionCode.EMA_QUESTION_DEACTIVATE_START);
			}
			// 분기 규칙에서 참조되는 질문은 비활성화 불가
			if (mapper.isReferencedInBranch(id)) {
				throw new CommonException(ExceptionCode.EMA_QUESTION_DEACTIVATE_REFERENCED);
			}
		}

		mapper.updateIsActive(id, request.getIsActive());

		return EmaQuestionResponse.builder()
				.emaQuestionId(id)
				.isActive(request.getIsActive())
				.build();
	}
}
