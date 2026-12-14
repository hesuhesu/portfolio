package com.hanahearing.product.bulkupdate.mapper;

import com.hanahearing.domain.ProductBulkUpdate;
import com.hanahearing.domain.ProductBulkUpdateChangeLog;
import com.hanahearing.domain.ProductBulkUpdateField;
import com.hanahearing.domain.ProductBulkUpdateTarget;
import com.hanahearing.domain.ProductBulkUpdateTargetField;
import com.hanahearing.product.bulkupdate.dto.request.ProductBulkUpdateListReq;
import com.hanahearing.product.bulkupdate.dto.response.ProductBulkUpdateListItemRes;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** 상품 일괄적용 작업 CRUD·실행 Mapper */
@Mapper
public interface ProductBulkUpdateMapper {

	List<ProductBulkUpdateListItemRes> findProductBulkUpdateList(ProductBulkUpdateListReq req);

	int countProductBulkUpdateList(ProductBulkUpdateListReq req);

	ProductBulkUpdate findProductBulkUpdateById(@Param("productBulkUpdateId") Long productBulkUpdateId);

	List<ProductBulkUpdateTarget> findTargetsByBulkUpdateId(
			@Param("productBulkUpdateId") Long productBulkUpdateId);

	List<ProductBulkUpdateTargetField> findTargetFieldsByBulkUpdateId(
			@Param("productBulkUpdateId") Long productBulkUpdateId);

	/** 적용 전 값 복원용 change_log (스키마 추가 없음) */
	List<ProductBulkUpdateChangeLog> findChangeLogsByBulkUpdateId(
			@Param("productBulkUpdateId") Long productBulkUpdateId);

	/** 레거시 작업 헤더 필드 (구 API 호환) */
	List<ProductBulkUpdateField> findFieldsByBulkUpdateId(
			@Param("productBulkUpdateId") Long productBulkUpdateId);

	/** 예약 시각이 도래한 PENDING 예약 작업 ID 목록 */
	List<Long> findDueScheduledBulkUpdateIds(@Param("limit") int limit);

	/** PENDING → PROCESSING 선점 (영향 행 0이면 다른 인스턴스가 처리 중) */
	int claimProductBulkUpdateForProcessing(@Param("productBulkUpdateId") Long productBulkUpdateId);

	int insertProductBulkUpdate(ProductBulkUpdate productBulkUpdate);

	int insertProductBulkUpdateTarget(ProductBulkUpdateTarget target);

	int insertProductBulkUpdateTargetFields(
			@Param("productBulkUpdateTargetId") Long productBulkUpdateTargetId,
			@Param("fields") List<ProductBulkUpdateTargetField> fields);

	int insertProductBulkUpdateFields(@Param("productBulkUpdateId") Long productBulkUpdateId,
			@Param("fields") List<ProductBulkUpdateField> fields);

	int insertProductBulkUpdateTargets(@Param("productBulkUpdateId") Long productBulkUpdateId,
			@Param("targets") List<ProductBulkUpdateTarget> targets);

	int updateProductBulkUpdateHeader(ProductBulkUpdate productBulkUpdate);

	int updateProductBulkUpdateTotalCount(@Param("productBulkUpdateId") Long productBulkUpdateId,
			@Param("totalCount") int totalCount);

	int completeProductBulkUpdate(ProductBulkUpdate productBulkUpdate);

	int markProductBulkUpdateFailed(@Param("productBulkUpdateId") Long productBulkUpdateId,
			@Param("summaryMessage") String summaryMessage);

	int updateTargetResult(ProductBulkUpdateTarget target);

	int updateProductBulkFields(@Param("productId") Long productId,
			@Param("fields") Map<String, Object> fields);

	int insertProductBulkUpdateChangeLogs(
			@Param("logs") List<ProductBulkUpdateChangeLog> logs);

	int deleteFieldsByBulkUpdateId(@Param("productBulkUpdateId") Long productBulkUpdateId);

	int deleteTargetsByBulkUpdateId(@Param("productBulkUpdateId") Long productBulkUpdateId);

	int cancelProductBulkUpdate(@Param("productBulkUpdateId") Long productBulkUpdateId);
}
