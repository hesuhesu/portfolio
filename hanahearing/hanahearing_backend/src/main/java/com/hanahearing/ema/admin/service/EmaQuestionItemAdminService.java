package com.hanahearing.ema.admin.service;

import com.hanahearing.common.PaginationReq;
import com.hanahearing.ema.admin.dto.request.EmaQuestionItemCreateRequest;
import com.hanahearing.ema.admin.dto.request.EmaQuestionItemToggleActiveRequest;
import com.hanahearing.ema.admin.dto.request.EmaQuestionItemUpdateRequest;
import com.hanahearing.ema.admin.dto.response.EmaQuestionItemListResponse;
import com.hanahearing.ema.admin.dto.response.EmaQuestionItemResponse;
import com.hanahearing.ema.admin.mapper.EmaQuestionAdminMapper;
import com.hanahearing.ema.admin.mapper.EmaQuestionItemAdminMapper;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmaQuestionItemAdminService {

	private final EmaQuestionItemAdminMapper mapper;
	private final EmaQuestionAdminMapper questionMapper;

	public EmaQuestionItemListResponse getItemList(Long questionId, PaginationReq pagination) {
		// 부모 질문 존재 확인
		if (questionMapper.selectQuestionById(questionId) == null) {
			throw new CommonException(ExceptionCode.EMA_QUESTION_NOT_FOUND);
		}

		var list = mapper.searchItemsByQuestionId(questionId, pagination.getLimit(), pagination.getOffset());
		int totalCount = mapper.countItemsByQuestionId(questionId);

		return EmaQuestionItemListResponse.builder()
				.list(list)
				.totalCount(totalCount)
				.pageNo(pagination.getPageNo())
				.limit(pagination.getLimit())
				.build();
	}

	public EmaQuestionItemResponse getItemDetail(Long id) {
		EmaQuestionItemResponse item = mapper.selectItemById(id);
		if (item == null) {
			throw new CommonException(ExceptionCode.EMA_QUESTION_ITEM_NOT_FOUND);
		}
		return item;
	}

	@Transactional
	public EmaQuestionItemResponse createItem(Long questionId, EmaQuestionItemCreateRequest request) {
		log.info("EMA 문항 등록 - questionId: {}", questionId);

		// 부모 질문 존재 확인
		if (questionMapper.selectQuestionById(questionId) == null) {
			throw new CommonException(ExceptionCode.EMA_QUESTION_NOT_FOUND);
		}

		mapper.insertItem(request, questionId);

		return getItemDetail(request.getEmaQuestionItemId());
	}

	@Transactional
	public EmaQuestionItemResponse updateItem(Long id, EmaQuestionItemUpdateRequest request) {
		log.info("EMA 문항 수정 - id: {}", id);

		getItemDetail(id); // 존재 확인
		mapper.updateItem(id, request);

		return getItemDetail(id);
	}

	@Transactional
	public EmaQuestionItemResponse toggleActive(Long id, EmaQuestionItemToggleActiveRequest request) {
		log.info("EMA 문항 활성/비활성 전환 - id: {}, isActive: {}", id, request.getIsActive());

		getItemDetail(id); // 존재 확인

		if (Boolean.FALSE.equals(request.getIsActive())) {
			if (mapper.isReferencedInBranchItem(id)) {
				throw new CommonException(ExceptionCode.EMA_QUESTION_ITEM_DEACTIVATE_REFERENCED);
			}
		}

		mapper.updateIsActive(id, request.getIsActive());

		return EmaQuestionItemResponse.builder()
				.emaQuestionItemId(id)
				.isActive(request.getIsActive())
				.build();
	}
}
