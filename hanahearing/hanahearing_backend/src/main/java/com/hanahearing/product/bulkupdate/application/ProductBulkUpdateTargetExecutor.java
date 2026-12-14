package com.hanahearing.product.bulkupdate.application;

import com.hanahearing.domain.Product;
import com.hanahearing.domain.ProductBulkUpdateChangeLog;
import com.hanahearing.domain.ProductBulkUpdateField;
import com.hanahearing.domain.ProductBulkUpdateTarget;
import com.hanahearing.product.bulkupdate.mapper.ProductBulkUpdateMapper;
import com.hanahearing.product.bulkupdate.support.ProductBulkUpdateFieldValueApplier;
import com.hanahearing.product.mapper.ProductMapper;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/** 대상 상품 1건에 일괄적용 필드를 반영하고 결과를 기록 */
@Component
@RequiredArgsConstructor
@Slf4j
public class ProductBulkUpdateTargetExecutor {

	private final ProductBulkUpdateMapper productBulkUpdateMapper;
	private final ProductMapper productMapper;

	/** 작업 전체 최종 상태 산출 (순수 계산) */
	public static String resolveJobStatus(int successCount, int failCount, int skipCount, int totalCount) {
		if (successCount == totalCount) {
			return "COMPLETED";
		}
		if (successCount == 0) {
			return "FAILED";
		}
		return "PARTIAL";
	}

	/** 대상 상품 1건에 필드 일괄 반영 */
	public TargetApplyOutcome applyToTarget(
			Long productBulkUpdateId,
			ProductBulkUpdateTarget target,
			List<ProductBulkUpdateField> fields,
			Map<String, Object> updateColumns
	) {
		Product product = productMapper.findProductById(target.getProductId());
		if (product == null) {
			recordTargetResult(target, "SKIPPED", "PRODUCT_NOT_FOUND", "상품을 찾을 수 없습니다.");
			return TargetApplyOutcome.SKIPPED;
		}
		if (Boolean.TRUE.equals(product.getDeleted())) {
			recordTargetResult(target, "SKIPPED", "PRODUCT_DELETED", "삭제된 상품입니다.");
			return TargetApplyOutcome.SKIPPED;
		}
		if (!Boolean.TRUE.equals(product.getAvailable())) {
			recordTargetResult(target, "SKIPPED", "PRODUCT_UNAVAILABLE", "단종 상품입니다.");
			return TargetApplyOutcome.SKIPPED;
		}

		try {
			List<ProductBulkUpdateChangeLog> changeLogs = new ArrayList<>();
			for (ProductBulkUpdateField field : fields) {
				String beforeValue = ProductBulkUpdateFieldValueApplier.readAsString(product, field.getFieldKey());
				String afterValue = field.getFieldValue();
				if (Objects.equals(beforeValue, afterValue)) {
					continue;
				}
				changeLogs.add(ProductBulkUpdateChangeLog.builder()
						.productBulkUpdateId(productBulkUpdateId)
						.productBulkUpdateTargetId(target.getProductBulkUpdateTargetId())
						.productId(target.getProductId())
						.fieldKey(field.getFieldKey())
						.beforeValue(beforeValue)
						.afterValue(afterValue)
						.build());
			}

			int updatedRows = productBulkUpdateMapper.updateProductBulkFields(target.getProductId(), updateColumns);
			if (updatedRows == 0) {
				recordTargetResult(target, "FAILED", "UPDATE_FAILED", "상품 업데이트에 실패했습니다.");
				return TargetApplyOutcome.FAILED;
			}

			if (!changeLogs.isEmpty()) {
				productBulkUpdateMapper.insertProductBulkUpdateChangeLogs(changeLogs);
			}
			recordTargetResult(target, "SUCCESS", null, null);
			return TargetApplyOutcome.SUCCESS;
		} catch (Exception e) {
			log.warn("상품 일괄적용 대상 처리 실패 - productBulkUpdateId={}, productId={}",
					productBulkUpdateId, target.getProductId(), e);
			recordTargetResult(target, "FAILED", "UPDATE_FAILED", e.getMessage());
			return TargetApplyOutcome.FAILED;
		}
	}

	private void recordTargetResult(
			ProductBulkUpdateTarget target,
			String status,
			String errorCode,
			String errorMessage
	) {
		target.setStatus(status);
		target.setErrorCode(errorCode);
		target.setErrorMessage(errorMessage);
		target.setAppliedAt(LocalDateTime.now());
		productBulkUpdateMapper.updateTargetResult(target);
	}
}
