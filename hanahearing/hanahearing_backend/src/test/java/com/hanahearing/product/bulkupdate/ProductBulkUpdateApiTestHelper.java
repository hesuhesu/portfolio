package com.hanahearing.product.bulkupdate;

import static org.assertj.core.api.Assertions.assertThat;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.product.bulkupdate.dto.model.ProductBulkUpdateFieldItem;
import com.hanahearing.product.bulkupdate.dto.model.ProductBulkUpdateTargetItem;
import com.hanahearing.product.bulkupdate.dto.request.ProductBulkUpdateCreateReq;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** 상품 일괄적용 API 통합·단위 테스트 공통 유틸 */
public final class ProductBulkUpdateApiTestHelper {

	public static final String API_BASE = "/api/product/bulk-update";
	public static final String ADMIN_TEST_ALIAS = "testuserHQ";

	public static final class ResponseFields {
		public static final String CODE = "$.code";
		public static final String MESSAGE = "$.message";
		public static final String RESULT = "$.result";
	}

	public static final class Codes {
		public static final String SUCCESS = "0000";
		public static final String VALIDATION = "0001";
		public static final String NOT_FOUND = "E000004";
		public static final String INVALID_CONDITION = "E000016";
		public static final String FORBIDDEN = "E403";
	}

	private ProductBulkUpdateApiTestHelper() {
	}

	/** 본부 관리자(testuserHQ) 테스트 토큰 발급 */
	public static String getAdminAccessToken(MockMvc mockMvc, ObjectMapper objectMapper) throws Exception {
		return getTestToken(mockMvc, objectMapper, ADMIN_TEST_ALIAS);
	}

	/** 가맹점(testuserSTORE) 테스트 토큰 발급 */
	public static String getStoreAccessToken(MockMvc mockMvc, ObjectMapper objectMapper) throws Exception {
		return getTestToken(mockMvc, objectMapper, "testuserSTORE");
	}

	private static String getTestToken(MockMvc mockMvc, ObjectMapper objectMapper, String testAlias)
			throws Exception {
		MvcResult result = mockMvc.perform(post("/api/auth/test-token")
						.param("testAlias", testAlias))
				.andExpect(status().isOk())
				.andReturn();
		JsonNode root = objectMapper.readTree(result.getResponse().getContentAsString());
		return root.get("result").get("accessToken").asText();
	}

	public static String authHeaderValue(String accessToken) {
		return "Bearer " + accessToken;
	}

	/** 단위·통합 테스트용 유효 IMMEDIATE 요청 */
	public static ProductBulkUpdateCreateReq validImmediateRequest(Long productId, long newHqPrice) {
		return ProductBulkUpdateCreateReq.builder()
				.executionMode("IMMEDIATE")
				.description("테스트 일괄적용")
				.targets(List.of(targetItem(productId, String.valueOf(newHqPrice))))
				.build();
	}

	/** 단위·통합 테스트용 유효 SCHEDULED 요청 */
	public static ProductBulkUpdateCreateReq validScheduledRequest(
			Long productId,
			long newHqPrice,
			LocalDateTime scheduledAt
	) {
		return ProductBulkUpdateCreateReq.builder()
				.executionMode("SCHEDULED")
				.scheduledAt(scheduledAt)
				.description("테스트 예약 일괄적용")
				.targets(List.of(targetItem(productId, String.valueOf(newHqPrice))))
				.build();
	}

	/** 컨트롤러 유효성 테스트용 최소 유효 베이스 */
	public static ProductBulkUpdateCreateReq validBaseRequest() {
		return ProductBulkUpdateCreateReq.builder()
				.executionMode("IMMEDIATE")
				.description("유효성 테스트")
				.targets(List.of(targetItem(1L, "100000")))
				.build();
	}

	public static ProductBulkUpdateFieldItem hqPriceField(String value) {
		return ProductBulkUpdateFieldItem.builder()
				.fieldKey("hq_price")
				.fieldValue(value)
				.valueType("BIGINT")
				.build();
	}

	public static ProductBulkUpdateFieldItem fieldItem(String fieldKey, String fieldValue, String valueType) {
		return ProductBulkUpdateFieldItem.builder()
				.fieldKey(fieldKey)
				.fieldValue(fieldValue)
				.valueType(valueType)
				.build();
	}

	public static ProductBulkUpdateTargetItem targetItem(Long productId) {
		return targetItem(productId, "100000");
	}

	public static ProductBulkUpdateTargetItem targetItem(Long productId, String hqPriceValue) {
		return ProductBulkUpdateTargetItem.builder()
				.productId(productId)
				.productCode("TEST-CODE")
				.productName("테스트 상품")
				.fields(List.of(hqPriceField(hqPriceValue)))
				.build();
	}

	/** available=true, deleted=false 상품 1건 조회 */
	public static Map<String, Object> findAvailableProduct(JdbcTemplate jdbcTemplate) {
		List<Map<String, Object>> rows = jdbcTemplate.queryForList("""
				SELECT product_id, hq_price, product_code, product_name
				FROM product
				WHERE is_available = true AND is_deleted = false
				ORDER BY product_id
				LIMIT 1
				""");
		return rows.isEmpty() ? null : rows.getFirst();
	}

	public static Long longValue(Object value) {
		if (value == null) {
			return null;
		}
		if (value instanceof Number number) {
			return number.longValue();
		}
		return Long.parseLong(value.toString());
	}

	public static void assertBulkUpdateHeader(
			JdbcTemplate jdbcTemplate,
			long productBulkUpdateId,
			String executionMode,
			String status
	) {
		Map<String, Object> row = jdbcTemplate.queryForMap(
				"SELECT execution_mode, status, total_count FROM product_bulk_update WHERE product_bulk_update_id = ?",
				productBulkUpdateId);
		assertThat(row.get("execution_mode")).isEqualTo(executionMode);
		assertThat(row.get("status")).isEqualTo(status);
	}

	public static void assertBulkUpdateTargetField(
			JdbcTemplate jdbcTemplate,
			long productBulkUpdateId,
			long productId,
			String fieldKey,
			String fieldValue
	) {
		Map<String, Object> row = jdbcTemplate.queryForMap("""
				SELECT tf.field_key, tf.field_value
				FROM product_bulk_update_target_field tf
				INNER JOIN product_bulk_update_target t
					ON t.product_bulk_update_target_id = tf.product_bulk_update_target_id
				WHERE t.product_bulk_update_id = ?
				  AND t.product_id = ?
				  AND tf.field_key = ?
				""", productBulkUpdateId, productId, fieldKey);
		assertThat(row.get("field_key")).isEqualTo(fieldKey);
		assertThat(row.get("field_value")).isEqualTo(fieldValue);
	}

	/** @deprecated 레거시 작업 헤더 필드 검증 — 신규는 assertBulkUpdateTargetField 사용 */
	public static void assertBulkUpdateField(
			JdbcTemplate jdbcTemplate,
			long productBulkUpdateId,
			String fieldKey,
			String fieldValue
	) {
		Map<String, Object> row = jdbcTemplate.queryForMap("""
				SELECT field_key, field_value
				FROM product_bulk_update_field
				WHERE product_bulk_update_id = ? AND field_key = ?
				""", productBulkUpdateId, fieldKey);
		assertThat(row.get("field_key")).isEqualTo(fieldKey);
		assertThat(row.get("field_value")).isEqualTo(fieldValue);
	}

	public static void assertTargetStatus(
			JdbcTemplate jdbcTemplate,
			long productBulkUpdateId,
			long productId,
			String status
	) {
		Map<String, Object> row = jdbcTemplate.queryForMap("""
				SELECT status
				FROM product_bulk_update_target
				WHERE product_bulk_update_id = ? AND product_id = ?
				""", productBulkUpdateId, productId);
		assertThat(row.get("status")).isEqualTo(status);
	}

	public static void assertProductHqPrice(JdbcTemplate jdbcTemplate, long productId, long expectedPrice) {
		Long actual = jdbcTemplate.queryForObject(
				"SELECT hq_price FROM product WHERE product_id = ?",
				Long.class,
				productId);
		assertThat(actual).isEqualTo(expectedPrice);
	}

	public static void assertChangeLogExists(
			JdbcTemplate jdbcTemplate,
			long productBulkUpdateId,
			long productId,
			String fieldKey,
			String afterValue
	) {
		Integer count = jdbcTemplate.queryForObject("""
				SELECT COUNT(*)
				FROM product_bulk_update_change_log
				WHERE product_bulk_update_id = ?
				  AND product_id = ?
				  AND field_key = ?
				  AND after_value = ?
				""", Integer.class, productBulkUpdateId, productId, fieldKey, afterValue);
		assertThat(count).isGreaterThan(0);
	}

	public static int countChangeLogs(JdbcTemplate jdbcTemplate, long productBulkUpdateId) {
		Integer count = jdbcTemplate.queryForObject(
				"SELECT COUNT(*) FROM product_bulk_update_change_log WHERE product_bulk_update_id = ?",
				Integer.class,
				productBulkUpdateId);
		return count != null ? count : 0;
	}

	public static void setScheduledAtInPast(JdbcTemplate jdbcTemplate, long productBulkUpdateId) {
		jdbcTemplate.update("""
				UPDATE product_bulk_update
				SET scheduled_at = CURRENT_TIMESTAMP - INTERVAL '1 minute'
				WHERE product_bulk_update_id = ?
				""", productBulkUpdateId);
	}
}
