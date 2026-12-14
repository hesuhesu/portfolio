package com.hanahearing.product.bulkupdate.application;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.domain.Product;
import com.hanahearing.domain.ProductBulkUpdateField;
import com.hanahearing.domain.ProductBulkUpdateTarget;
import com.hanahearing.product.bulkupdate.mapper.ProductBulkUpdateMapper;
import com.hanahearing.product.mapper.ProductMapper;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.junit.jupiter.MockitoExtension;

/** 대상 상품 스킵·성공·실패·작업 상태 산출 */
@ExtendWith(MockitoExtension.class)
class ProductBulkUpdateTargetExecutorTest {

	private ProductBulkUpdateMapper bulkUpdateMapper;
	private ProductMapper productMapper;
	private ProductBulkUpdateTargetExecutor executor;

	@BeforeEach
	void setUp() {
		bulkUpdateMapper = mock(ProductBulkUpdateMapper.class);
		productMapper = mock(ProductMapper.class);
		executor = new ProductBulkUpdateTargetExecutor(bulkUpdateMapper, productMapper);
	}

	@Test
	void resolveJobStatus_allSuccess_returnsCompleted() {
		assertThat(ProductBulkUpdateTargetExecutor.resolveJobStatus(3, 0, 0, 3))
				.isEqualTo("COMPLETED");
	}

	@Test
	void resolveJobStatus_noSuccess_returnsFailed() {
		assertThat(ProductBulkUpdateTargetExecutor.resolveJobStatus(0, 2, 1, 3))
				.isEqualTo("FAILED");
	}

	@Test
	void resolveJobStatus_partialSuccess_returnsPartial() {
		assertThat(ProductBulkUpdateTargetExecutor.resolveJobStatus(1, 1, 1, 3))
				.isEqualTo("PARTIAL");
	}

	@Test
	void applyToTarget_productNotFound_skips() {
		var target = target(10L, 100L);
		when(productMapper.findProductById(100L)).thenReturn(null);

		TargetApplyOutcome outcome = executor.applyToTarget(1L, target, List.of(), Map.of());

		assertThat(outcome).isEqualTo(TargetApplyOutcome.SKIPPED);
		assertThat(target.getStatus()).isEqualTo("SKIPPED");
		assertThat(target.getErrorCode()).isEqualTo("PRODUCT_NOT_FOUND");
		verify(bulkUpdateMapper).updateTargetResult(target);
		verify(bulkUpdateMapper, never()).updateProductBulkFields(anyLong(), any());
	}

	@Test
	void applyToTarget_success_updatesProductAndRecordsChangeLog() {
		var target = target(10L, 100L);
		var product = Product.builder()
				.productId(100L)
				.available(true)
				.deleted(false)
				.hqPrice(1000L)
				.build();
		var field = ProductBulkUpdateField.builder()
				.fieldKey("hq_price")
				.fieldValue("2000")
				.valueType("BIGINT")
				.build();

		when(productMapper.findProductById(100L)).thenReturn(product);
		when(bulkUpdateMapper.updateProductBulkFields(eq(100L), any())).thenReturn(1);

		TargetApplyOutcome outcome = executor.applyToTarget(
				1L, target, List.of(field), Map.of("hq_price", 2000L));

		assertThat(outcome).isEqualTo(TargetApplyOutcome.SUCCESS);
		assertThat(target.getStatus()).isEqualTo("SUCCESS");

		ArgumentCaptor<List> logsCaptor = ArgumentCaptor.forClass(List.class);
		verify(bulkUpdateMapper).insertProductBulkUpdateChangeLogs(logsCaptor.capture());
		assertThat(logsCaptor.getValue()).hasSize(1);
		verify(bulkUpdateMapper).updateTargetResult(target);
	}

	@Test
	void applyToTarget_updateReturnsZero_fails() {
		var target = target(10L, 100L);
		var product = Product.builder()
				.productId(100L)
				.available(true)
				.deleted(false)
				.build();

		when(productMapper.findProductById(100L)).thenReturn(product);
		when(bulkUpdateMapper.updateProductBulkFields(eq(100L), any())).thenReturn(0);

		TargetApplyOutcome outcome = executor.applyToTarget(1L, target, List.of(), Map.of());

		assertThat(outcome).isEqualTo(TargetApplyOutcome.FAILED);
		assertThat(target.getStatus()).isEqualTo("FAILED");
		assertThat(target.getErrorCode()).isEqualTo("UPDATE_FAILED");
		verify(bulkUpdateMapper, never()).insertProductBulkUpdateChangeLogs(anyList());
	}

	private static ProductBulkUpdateTarget target(Long targetId, Long productId) {
		return ProductBulkUpdateTarget.builder()
				.productBulkUpdateTargetId(targetId)
				.productId(productId)
				.build();
	}
}
