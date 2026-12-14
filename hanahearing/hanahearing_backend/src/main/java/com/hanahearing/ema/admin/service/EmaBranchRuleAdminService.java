package com.hanahearing.ema.admin.service;

import com.hanahearing.ema.admin.dto.request.EmaBranchRuleCreateRequest;
import com.hanahearing.ema.admin.dto.request.EmaBranchRuleUpdateRequest;
import com.hanahearing.ema.admin.dto.response.EmaBranchRuleConditionItemResponse;
import com.hanahearing.ema.admin.dto.response.EmaBranchRuleResponse;
import com.hanahearing.ema.admin.mapper.EmaBranchRuleAdminMapper;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmaBranchRuleAdminService {

	private final EmaBranchRuleAdminMapper mapper;

	/**
	 * 질문별 분기 규칙 목록 조회
	 * 기본 규칙 최상단, 그 다음 priority 오름차순 정렬
	 */
	public List<EmaBranchRuleResponse> getBranchRuleList(Long emaQuestionId) {
		List<Map<String, Object>> rows = mapper.searchBranchRulesByQuestionId(emaQuestionId);
		boolean hasExistingDefault = mapper.existsDefaultByQuestionId(emaQuestionId);

		return rows.stream().map(row -> buildBranchRuleResponse(row, hasExistingDefault)).toList();
	}

	/**
	 * 분기 규칙 생성
	 */
	@Transactional
	public EmaBranchRuleResponse createBranchRule(Long emaQuestionId, EmaBranchRuleCreateRequest request) {
		log.info("EMA 분기 규칙 등록 - questionId: {}, isDefault: {}", emaQuestionId, request.getIsDefault());

		boolean isDefault = Boolean.TRUE.equals(request.getIsDefault());

		// 1. 기본 규칙 중복 체크
		if (isDefault && mapper.existsDefaultByQuestionId(emaQuestionId)) {
			throw new CommonException(ExceptionCode.EMA_BRANCH_RULE_DEFAULT_EXISTS);
		}

		// 2. 비기본 규칙 필수 필드 검증 + 자기 참조 방지
		if (!isDefault) {
			validateNonDefaultFields(request.getConditionType(), request.getPriority(), request.getConditionItemIds());
			if (emaQuestionId.equals(request.getNextEmaQuestionId())) {
				throw new CommonException(ExceptionCode.EMA_BRANCH_RULE_SELF_REF);
			}
		}

		// 3. emaQuestionId 설정 후 insert
		request.setEmaQuestionId(emaQuestionId);

		if (isDefault) {
			request.setConditionType("ANY");
			request.setPriority(0);
			request.setConditionItemIds(Collections.emptyList());
		}

		mapper.insertBranchRule(request);

		// 4. 조건 문항 insert (비기본 규칙만)
		if (!isDefault && request.getConditionItemIds() != null && !request.getConditionItemIds().isEmpty()) {
			mapper.insertBranchRuleItems(request.getEmaQuestionBranchId(), request.getConditionItemIds());
		}

		// 5. 응답 생성 (DB에서 재조회하여 정확한 데이터 반환)
		return buildBranchRuleResponse(
				getBranchRuleRow(request.getEmaQuestionBranchId()),
				mapper.existsDefaultByQuestionId(emaQuestionId)
		);
	}

	/**
	 * 분기 규칙 수정
	 */
	@Transactional
	public EmaBranchRuleResponse updateBranchRule(Long branchId, EmaBranchRuleUpdateRequest request) {
		log.info("EMA 분기 규칙 수정 - branchId: {}, isDefault: {}", branchId, request.getIsDefault());

		// 1. 존재 확인
		if (!mapper.existsById(branchId)) {
			throw new CommonException(ExceptionCode.EMA_BRANCH_RULE_NOT_FOUND);
		}

		boolean isDefault = Boolean.TRUE.equals(request.getIsDefault());

		// 기본 규칙 중복 체크 (자기 자신이 기존 기본 규칙이면 허용)
		if (isDefault) {
			Long emaQuestionId = mapper.selectQuestionIdByBranchId(branchId);
			boolean hasOtherDefault = mapper.existsDefaultByQuestionId(emaQuestionId);
			if (hasOtherDefault) {
				Map<String, Object> current = getBranchRuleRow(branchId);
				if (current == null || !Boolean.TRUE.equals(current.get("is_default"))) {
					throw new CommonException(ExceptionCode.EMA_BRANCH_RULE_DEFAULT_EXISTS);
				}
			}
		}

		// 2. 비기본 규칙 필수 필드 검증 + 자기 참조 방지
		if (!isDefault) {
			Long emaQuestionId = mapper.selectQuestionIdByBranchId(branchId);
			validateNonDefaultFields(request.getConditionType(), request.getPriority(), request.getConditionItemIds());
			if (emaQuestionId.equals(request.getNextEmaQuestionId())) {
				throw new CommonException(ExceptionCode.EMA_BRANCH_RULE_SELF_REF);
			}
		}

		// 3. 기본값 세팅
		String conditionType = isDefault ? "ANY" : request.getConditionType();
		Integer priority = isDefault ? 0 : request.getPriority();

		// 4. branch 수정
		mapper.updateBranchRule(branchId, request.getNextEmaQuestionId(), conditionType, priority, isDefault);

		// 5. 조건 문항 재설정 (기존 삭제 후 재insert)
		mapper.deleteBranchRuleItems(branchId);
		if (!isDefault && request.getConditionItemIds() != null && !request.getConditionItemIds().isEmpty()) {
			mapper.insertBranchRuleItems(branchId, request.getConditionItemIds());
		}

		// 6. 응답 생성 (수정 후 DB에서 재조회)
		Long emaQuestionId = mapper.selectQuestionIdByBranchId(branchId);
		boolean hasExistingDefault = mapper.existsDefaultByQuestionId(emaQuestionId);
		Map<String, Object> updatedRow = getBranchRuleRow(branchId);

		if (updatedRow != null) {
			return buildBranchRuleResponse(updatedRow, hasExistingDefault);
		}

		return EmaBranchRuleResponse.builder()
				.emaQuestionBranchId(branchId)
				.emaQuestionId(emaQuestionId)
				.nextEmaQuestionId(request.getNextEmaQuestionId())
				.isDefault(isDefault)
				.conditionType(conditionType)
				.priority(priority)
				.conditionItemIds(isDefault ? Collections.emptyList() : request.getConditionItemIds())
				.hasExistingDefault(hasExistingDefault)
				.build();
	}

	/**
	 * 분기 규칙 삭제
	 * 기본 규칙도 삭제 가능 (프론트엔드에서 경고 모달 표시 후 호출)
	 */
	@Transactional
	public void deleteBranchRule(Long branchId) {
		log.info("EMA 분기 규칙 삭제 - branchId: {}", branchId);

		if (!mapper.existsById(branchId)) {
			throw new CommonException(ExceptionCode.EMA_BRANCH_RULE_NOT_FOUND);
		}

		// branch_item 먼저 삭제 (FK CASCADE 없음)
		mapper.deleteBranchRuleItems(branchId);
		mapper.deleteBranchRule(branchId);
	}

	// ── private helpers ──

	private void validateNonDefaultFields(String conditionType, Integer priority, List<Long> conditionItemIds) {
		if (conditionType == null || (!conditionType.equals("ANY") && !conditionType.equals("ALL"))) {
			throw new CommonException(ExceptionCode.EMA_BRANCH_RULE_CONDITION_TYPE_INVALID);
		}
		if (priority == null || priority < 1) {
			throw new CommonException(ExceptionCode.EMA_BRANCH_RULE_PRIORITY_INVALID);
		}
		if (conditionItemIds == null || conditionItemIds.isEmpty()) {
			throw new CommonException(ExceptionCode.EMA_BRANCH_RULE_CONDITION_ITEMS_REQUIRED);
		}
	}

	private List<EmaBranchRuleConditionItemResponse> buildConditionItems(Long branchId) {
		List<Map<String, Object>> rows = mapper.selectConditionItems(branchId);
		return rows.stream()
				.map(row -> EmaBranchRuleConditionItemResponse.builder()
						.id(toLong(row.get("id")))
						.text((String) row.get("text"))
						.value(toInteger(row.get("value")))
						.build())
				.toList();
	}

	private EmaBranchRuleResponse buildBranchRuleResponse(Map<String, Object> row, boolean hasExistingDefault) {
		Long branchId = toLong(row.get("ema_question_branch_id"));
		List<Long> itemIds = mapper.selectConditionItemIds(branchId);
		List<EmaBranchRuleConditionItemResponse> conditionItems = buildConditionItems(branchId);

		return EmaBranchRuleResponse.builder()
				.emaQuestionBranchId(branchId)
				.emaQuestionId(toLong(row.get("ema_question_id")))
				.nextEmaQuestionId(toLong(row.get("next_ema_question_id")))
				.nextQuestionCode((String) row.get("next_question_code"))
				.nextQuestionText((String) row.get("next_question_text"))
				.isDefault((Boolean) row.get("is_default"))
				.conditionType((String) row.get("condition_type"))
				.priority(toInteger(row.get("priority")))
				.conditionItemIds(itemIds)
				.conditionItems(conditionItems)
				.hasExistingDefault(hasExistingDefault)
				.build();
	}

	private Map<String, Object> getBranchRuleRow(Long branchId) {
		Map<String, Object> row = mapper.searchBranchRulesByQuestionId(
				mapper.selectQuestionIdByBranchId(branchId)
		).stream()
				.filter(r -> branchId.equals(toLong(r.get("ema_question_branch_id"))))
				.findFirst()
				.orElse(null);
		return row;
	}

	private Long toLong(Object val) {
		if (val == null) return null;
		return val instanceof Number ? ((Number) val).longValue() : Long.parseLong(val.toString());
	}

	private Integer toInteger(Object val) {
		if (val == null) return null;
		return val instanceof Number ? ((Number) val).intValue() : Integer.parseInt(val.toString());
	}
}
