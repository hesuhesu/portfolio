package com.hanahearing.product.bulkupdate.service;

import com.hanahearing.domain.ProductBulkUpdate;
import com.hanahearing.domain.ProductBulkUpdateChangeLog;
import com.hanahearing.domain.ProductBulkUpdateField;
import com.hanahearing.domain.ProductBulkUpdateTarget;
import com.hanahearing.domain.User;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.product.bulkupdate.application.ProductBulkUpdateTargetExecutor;
import com.hanahearing.product.bulkupdate.application.TargetApplyOutcome;
import com.hanahearing.product.bulkupdate.dto.model.ProductBulkUpdateFieldItem;
import com.hanahearing.product.bulkupdate.dto.request.ProductBulkUpdateCreateReq;
import com.hanahearing.product.bulkupdate.dto.request.ProductBulkUpdateListReq;
import com.hanahearing.product.bulkupdate.dto.request.ProductBulkUpdateUpdateReq;
import com.hanahearing.product.bulkupdate.dto.response.ProductBulkUpdateDetailRes;
import com.hanahearing.product.bulkupdate.dto.response.ProductBulkUpdateListItemRes;
import com.hanahearing.product.bulkupdate.dto.response.ProductBulkUpdateListRes;
import com.hanahearing.product.bulkupdate.mapper.ProductBulkUpdateMapper;
import com.hanahearing.product.bulkupdate.support.ProductBulkUpdateAssembler;
import com.hanahearing.product.bulkupdate.support.ProductBulkUpdateBeforeFieldSupport;
import com.hanahearing.product.bulkupdate.support.ProductBulkUpdateFieldValueApplier;
import com.hanahearing.domain.ProductBulkUpdateTargetField;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** 상품 일괄적용 작업 CRUD·실행 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ProductBulkUpdateService {

	private static final int SCHEDULED_POLL_BATCH_LIMIT = 20;

	private static final String BULK_UPDATE_EXECUTION_AT_EXPR =
			"CASE WHEN b.execution_mode = 'SCHEDULED' THEN b.scheduled_at "
					+ "ELSE COALESCE(b.started_at, b.created_at) END";

	private static final Map<String, String> BULK_UPDATE_LIST_SORT = Map.of(
			"description", ListSortUtils.text("b.description"),
			"totalCount", "b.total_count",
			"status", "b.status",
			"createdAt", "b.created_at",
			"scheduledAt", "b.scheduled_at",
			"executionAt", BULK_UPDATE_EXECUTION_AT_EXPR);

	private final ProductBulkUpdateMapper productBulkUpdateMapper;
	private final ProductBulkUpdateAssembler productBulkUpdateAssembler;
	private final ProductBulkUpdateTargetExecutor productBulkUpdateTargetExecutor;

	@Transactional(readOnly = true)
	public ProductBulkUpdateListRes findProductBulkUpdateList(ProductBulkUpdateListReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				BULK_UPDATE_LIST_SORT,
				"b.created_at DESC, b.product_bulk_update_id DESC"));
		List<ProductBulkUpdateListItemRes> list =
				productBulkUpdateMapper.findProductBulkUpdateList(req);
		int totalCount = productBulkUpdateMapper.countProductBulkUpdateList(req);
		return ProductBulkUpdateListRes.builder()
				.list(list)
				.totalCount(totalCount)
				.build();
	}

	@Transactional(readOnly = true)
	public ProductBulkUpdateDetailRes getProductBulkUpdateDetail(Long productBulkUpdateId) {
		ProductBulkUpdate header = productBulkUpdateMapper.findProductBulkUpdateById(productBulkUpdateId);
		if (header == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		List<ProductBulkUpdateField> legacyFields =
				productBulkUpdateMapper.findFieldsByBulkUpdateId(productBulkUpdateId);
		List<ProductBulkUpdateTarget> targets =
				productBulkUpdateMapper.findTargetsByBulkUpdateId(productBulkUpdateId);
		List<ProductBulkUpdateTargetField> targetFields =
				productBulkUpdateMapper.findTargetFieldsByBulkUpdateId(productBulkUpdateId);
		Map<Long, List<ProductBulkUpdateTargetField>> fieldsByTargetId = targetFields.stream()
				.collect(Collectors.groupingBy(ProductBulkUpdateTargetField::getProductBulkUpdateTargetId));
		// targetId → (fieldKey → beforeValue). SUCCESS 건 적용 전 복원
		Map<Long, Map<String, String>> changeLogBeforeByTargetId = new HashMap<>();
		for (ProductBulkUpdateChangeLog logRow :
				productBulkUpdateMapper.findChangeLogsByBulkUpdateId(productBulkUpdateId)) {
			changeLogBeforeByTargetId
					.computeIfAbsent(logRow.getProductBulkUpdateTargetId(), id -> new HashMap<>())
					.put(logRow.getFieldKey(), logRow.getBeforeValue());
		}

		return ProductBulkUpdateDetailRes.builder()
				.productBulkUpdateId(header.getProductBulkUpdateId())
				.executionMode(header.getExecutionMode())
				.scheduledAt(header.getScheduledAt())
				.status(header.getStatus())
				.description(header.getDescription())
				.requestedByUserId(header.getRequestedByUserId())
				.requestedByLoginId(header.getRequestedByLoginId())
				.requestedByName(header.getRequestedByName())
				.totalCount(header.getTotalCount())
				.successCount(header.getSuccessCount())
				.failCount(header.getFailCount())
				.skipCount(header.getSkipCount())
				.startedAt(header.getStartedAt())
				.completedAt(header.getCompletedAt())
				.summaryMessage(header.getSummaryMessage())
				.createdAt(header.getCreatedAt())
				.updatedAt(header.getUpdatedAt())
				.fields(legacyFields.stream().map(productBulkUpdateAssembler::toFieldItem).toList())
				.targets(targets.stream()
						.map(target -> {
							List<ProductBulkUpdateTargetField> fields =
									fieldsByTargetId.getOrDefault(target.getProductBulkUpdateTargetId(), List.of());
							if (fields.isEmpty() && !legacyFields.isEmpty()) {
								fields = legacyFields.stream()
										.map(legacy -> ProductBulkUpdateTargetField.builder()
												.fieldKey(legacy.getFieldKey())
												.fieldValue(legacy.getFieldValue())
												.valueType(legacy.getValueType())
												.build())
										.toList();
							}
							List<ProductBulkUpdateFieldItem> beforeFields =
									ProductBulkUpdateBeforeFieldSupport.buildBeforeFields(
											target,
											changeLogBeforeByTargetId.getOrDefault(
													target.getProductBulkUpdateTargetId(), Map.of()));
							return productBulkUpdateAssembler.toTargetItem(target, fields, beforeFields);
						})
						.toList())
				.build();
	}

	@Transactional
	public Long createProductBulkUpdate(User user, ProductBulkUpdateCreateReq req) {
		ProductBulkUpdate header = ProductBulkUpdate.builder()
				.executionMode(req.getExecutionMode())
				.scheduledAt(req.getScheduledAt())
				.description(req.getDescription())
				.status("PENDING")
				.requestedByUserId(user.getUserId().longValue())
				.totalCount(0)
				.build();

		productBulkUpdateMapper.insertProductBulkUpdate(header);
		productBulkUpdateAssembler.saveTargetsWithFields(
				header.getProductBulkUpdateId(), req.getTargets());

		if ("IMMEDIATE".equals(req.getExecutionMode())) {
			tryExecuteBulkUpdate(header.getProductBulkUpdateId());
		}
		return header.getProductBulkUpdateId();
	}

	@Transactional
	public void updateProductBulkUpdate(Long productBulkUpdateId, ProductBulkUpdateUpdateReq req) {
		ProductBulkUpdate header = getProductBulkUpdateOrThrow(productBulkUpdateId);

		// 미실행 예약이 아니면 설명만 변경 (완료·취소 등)
		if (!isPendingScheduledJob(header)) {
			header.setDescription(req.getDescription());
			productBulkUpdateMapper.updateProductBulkUpdateHeader(header);
			return;
		}

		header.setScheduledAt(req.getScheduledAt());
		header.setDescription(req.getDescription());
		productBulkUpdateMapper.updateProductBulkUpdateHeader(header);

		productBulkUpdateMapper.deleteTargetsByBulkUpdateId(productBulkUpdateId);
		productBulkUpdateAssembler.saveTargetsWithFields(productBulkUpdateId, req.getTargets());
	}

	@Transactional
	public void cancelProductBulkUpdate(Long productBulkUpdateId) {
		ProductBulkUpdate header = getProductBulkUpdateOrThrow(productBulkUpdateId);
		assertPendingScheduledJob(header);
		productBulkUpdateMapper.cancelProductBulkUpdate(productBulkUpdateId);
	}

	/** 예약 시각이 도래한 PENDING 작업을 폴링·선점 후 실행 (스케줄러 진입점) */
	public void processDueScheduledBulkUpdates() {
		List<Long> dueJobIds = productBulkUpdateMapper.findDueScheduledBulkUpdateIds(SCHEDULED_POLL_BATCH_LIMIT);
		if (dueJobIds.isEmpty()) {
			return;
		}
		log.info("상품 일괄적용 예약 스케줄러 시작 - 대상 {}건", dueJobIds.size());
		for (Long productBulkUpdateId : dueJobIds) {
			try {
				tryExecuteBulkUpdate(productBulkUpdateId);
			} catch (Exception e) {
				log.error("상품 일괄적용 예약 실행 실패 - productBulkUpdateId={}", productBulkUpdateId, e);
			}
		}
	}

	/** PENDING 선점 후 execute (즉시적용·예약 스케줄러 공통) */
	@Transactional
	public void tryExecuteBulkUpdate(Long productBulkUpdateId) {
		if (productBulkUpdateMapper.claimProductBulkUpdateForProcessing(productBulkUpdateId) == 0) {
			log.debug("상품 일괄적용 선점 skip - productBulkUpdateId={}", productBulkUpdateId);
			return;
		}
		log.info("상품 일괄적용 실행 시작 - productBulkUpdateId={}", productBulkUpdateId);
		try {
			executeProductBulkUpdate(productBulkUpdateId);
		} catch (Exception e) {
			log.error("상품 일괄적용 실행 중 오류 - productBulkUpdateId={}", productBulkUpdateId, e);
			productBulkUpdateMapper.markProductBulkUpdateFailed(
					productBulkUpdateId,
					"실행 중 오류: " + e.getMessage()
			);
		}
	}

	/**
	 * 상세「즉시 적용」— 기존 PENDING 작업을 지금 실행 (헤더 신규 생성 없음).
	 * 등록 POST(IMMEDIATE)와 달리 작업 ID를 유지한다.
	 */
	@Transactional
	public void executeProductBulkUpdateNow(Long productBulkUpdateId) {
		ProductBulkUpdate header = getProductBulkUpdateOrThrow(productBulkUpdateId);
		if (!"PENDING".equals(header.getStatus())) {
			throw new CommonException(ExceptionCode.INVALID_CONDITION, "미실행 작업만 즉시 적용할 수 있습니다.");
		}
		if (productBulkUpdateMapper.claimProductBulkUpdateForProcessing(productBulkUpdateId) == 0) {
			throw new CommonException(ExceptionCode.INVALID_CONDITION, "이미 처리 중이거나 실행할 수 없는 작업입니다.");
		}
		log.info("상품 일괄적용 수동 즉시실행 - productBulkUpdateId={}", productBulkUpdateId);
		try {
			executeProductBulkUpdate(productBulkUpdateId);
		} catch (Exception e) {
			log.error("상품 일괄적용 즉시실행 오류 - productBulkUpdateId={}", productBulkUpdateId, e);
			productBulkUpdateMapper.markProductBulkUpdateFailed(
					productBulkUpdateId,
					"실행 중 오류: " + e.getMessage()
			);
			throw new CommonException(ExceptionCode.INVALID_CONDITION, "즉시 적용 중 오류가 발생했습니다.");
		}
	}

	/** PROCESSING 상태 작업의 대상 상품에 필드 일괄 반영 */
	public void executeProductBulkUpdate(Long productBulkUpdateId) {
		List<ProductBulkUpdateField> legacyFields =
				productBulkUpdateMapper.findFieldsByBulkUpdateId(productBulkUpdateId);
		List<ProductBulkUpdateTarget> targets =
				productBulkUpdateMapper.findTargetsByBulkUpdateId(productBulkUpdateId);
		List<ProductBulkUpdateTargetField> allTargetFields =
				productBulkUpdateMapper.findTargetFieldsByBulkUpdateId(productBulkUpdateId);
		Map<Long, List<ProductBulkUpdateTargetField>> fieldsByTargetId = allTargetFields.stream()
				.collect(Collectors.groupingBy(ProductBulkUpdateTargetField::getProductBulkUpdateTargetId));

		int successCount = 0;
		int failCount = 0;
		int skipCount = 0;

		for (ProductBulkUpdateTarget target : targets) {
			List<ProductBulkUpdateTargetField> targetFields =
					fieldsByTargetId.getOrDefault(target.getProductBulkUpdateTargetId(), List.of());
			List<ProductBulkUpdateField> fieldsToApply = resolveFieldsForTarget(targetFields, legacyFields);
			Map<String, Object> updateColumns = ProductBulkUpdateFieldValueApplier.toUpdateColumnMap(fieldsToApply);

			TargetApplyOutcome outcome = productBulkUpdateTargetExecutor.applyToTarget(
					productBulkUpdateId, target, fieldsToApply, updateColumns);
			switch (outcome) {
				case SUCCESS -> successCount++;
				case FAILED -> failCount++;
				case SKIPPED -> skipCount++;
			}
		}

		String finalStatus = ProductBulkUpdateTargetExecutor.resolveJobStatus(
				successCount, failCount, skipCount, targets.size());
		String summaryMessage = "성공 %d / 실패 %d / 스킵 %d".formatted(successCount, failCount, skipCount);

		productBulkUpdateMapper.completeProductBulkUpdate(ProductBulkUpdate.builder()
				.productBulkUpdateId(productBulkUpdateId)
				.status(finalStatus)
				.successCount(successCount)
				.failCount(failCount)
				.skipCount(skipCount)
				.summaryMessage(summaryMessage)
				.build());

		log.info("상품 일괄적용 실행 완료 - productBulkUpdateId={}, status={}, {}",
				productBulkUpdateId, finalStatus, summaryMessage);
	}

	/** 신규: 대상별 필드 / 레거시: 작업 헤더 필드 폴백 */
	private List<ProductBulkUpdateField> resolveFieldsForTarget(
			List<ProductBulkUpdateTargetField> targetFields,
			List<ProductBulkUpdateField> legacyFields
	) {
		if (!targetFields.isEmpty()) {
			return targetFields.stream()
					.map(field -> ProductBulkUpdateField.builder()
							.fieldKey(field.getFieldKey())
							.fieldValue(field.getFieldValue())
							.valueType(field.getValueType())
							.build())
					.toList();
		}
		return legacyFields;
	}

	private ProductBulkUpdate getProductBulkUpdateOrThrow(Long productBulkUpdateId) {
		ProductBulkUpdate header = productBulkUpdateMapper.findProductBulkUpdateById(productBulkUpdateId);
		if (header == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
		return header;
	}

	/** 미실행 예약 작업(PENDING + SCHEDULED)만 수정·취소 허용 */
	private void assertPendingScheduledJob(ProductBulkUpdate header) {
		if (!isPendingScheduledJob(header)) {
			throw new CommonException(ExceptionCode.INVALID_CONDITION, "미실행 예약 작업만 수정·취소할 수 있습니다.");
		}
	}

	private boolean isPendingScheduledJob(ProductBulkUpdate header) {
		return "PENDING".equals(header.getStatus()) && "SCHEDULED".equals(header.getExecutionMode());
	}
}
