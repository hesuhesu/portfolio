package com.hanahearing.product.bulkupdate;

import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.API_BASE;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.Codes;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.ResponseFields;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.assertBulkUpdateTargetField;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.assertBulkUpdateHeader;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.assertChangeLogExists;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.assertProductHqPrice;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.assertTargetStatus;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.authHeaderValue;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.countChangeLogs;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.findAvailableProduct;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.getAdminAccessToken;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.longValue;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.setScheduledAtInPast;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.validImmediateRequest;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.validScheduledRequest;
import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.product.bulkupdate.dto.request.ProductBulkUpdateCreateReq;
import com.hanahearing.product.bulkupdate.service.ProductBulkUpdateService;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.getStoreAccessToken;
import java.time.LocalDateTime;
import java.util.Map;
import org.junit.jupiter.api.Assumptions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureWebMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

/** 상품 일괄적용 API 통합 테스트 — DB 저장·실행·변경이력·취소 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureWebMvc
@ActiveProfiles("local")
@Transactional
@DisplayName("ProductBulkUpdate API 통합 테스트")
class ProductBulkUpdateApiIntegrationTest {

	@Autowired
	private WebApplicationContext context;

	@Autowired
	private ObjectMapper objectMapper;

	@Autowired
	private JdbcTemplate jdbcTemplate;

	@Autowired
	private ProductBulkUpdateService productBulkUpdateService;

	private MockMvc mockMvc;
	private String adminAccessToken;
	private String storeAccessToken;
	private Long testProductId;
	private Long originalHqPrice;

	@BeforeEach
	void setUp() throws Exception {
		mockMvc = MockMvcBuilders.webAppContextSetup(context)
				.apply(springSecurity())
				.build();

		adminAccessToken = getAdminAccessToken(mockMvc, objectMapper);
		storeAccessToken = getStoreAccessToken(mockMvc, objectMapper);

		Map<String, Object> product = findAvailableProduct(jdbcTemplate);
		Assumptions.assumeTrue(product != null, "available=true, deleted=false 상품이 DB에 없어 스킵합니다.");
		testProductId = longValue(product.get("product_id"));
		originalHqPrice = longValue(product.get("hq_price"));
		Assumptions.assumeTrue(testProductId != null, "테스트 상품 ID를 확인할 수 없어 스킵합니다.");
	}

	@Test
	@DisplayName("IMMEDIATE 등록 — DB 저장·실행·변경이력 검증")
	void createImmediate_persistsAndExecutes() throws Exception {
		long newHqPrice = pickDistinctHqPrice(originalHqPrice);
		ProductBulkUpdateCreateReq req = validImmediateRequest(testProductId, newHqPrice);

		long jobId = createBulkUpdateJob(req);

		mockMvc.perform(get(API_BASE + "/" + jobId)
						.header("Authorization", authHeaderValue(adminAccessToken)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath(ResponseFields.CODE).value(Codes.SUCCESS))
				.andExpect(jsonPath("$.result.executionMode").value("IMMEDIATE"))
				.andExpect(jsonPath("$.result.status").value("COMPLETED"))
				.andExpect(jsonPath("$.result.requestedByName").isNotEmpty())
				.andExpect(jsonPath("$.result.targets[0].fields[0].fieldKey").value("hq_price"))
				.andExpect(jsonPath("$.result.targets[0].fields[0].fieldValue").value(String.valueOf(newHqPrice)))
				.andExpect(jsonPath("$.result.targets[0].productId").value(testProductId.intValue()))
				.andExpect(jsonPath("$.result.targets[0].status").value("SUCCESS"))
				.andExpect(jsonPath("$.result.targets[0].appliedAt").exists());

		assertBulkUpdateHeader(jdbcTemplate, jobId, "IMMEDIATE", "COMPLETED");
		assertBulkUpdateTargetField(jdbcTemplate, jobId, testProductId, "hq_price", String.valueOf(newHqPrice));
		assertTargetStatus(jdbcTemplate, jobId, testProductId, "SUCCESS");
		assertProductHqPrice(jdbcTemplate, testProductId, newHqPrice);
		assertChangeLogExists(jdbcTemplate, jobId, testProductId, "hq_price", String.valueOf(newHqPrice));
	}

	@Test
	@DisplayName("SCHEDULED 등록 — PENDING 저장, 상품 미변경")
	void createScheduled_staysPendingUntilDue() throws Exception {
		long newHqPrice = pickDistinctHqPrice(originalHqPrice);
		LocalDateTime scheduledAt = LocalDateTime.now().plusHours(2);
		ProductBulkUpdateCreateReq req = validScheduledRequest(testProductId, newHqPrice, scheduledAt);

		long jobId = createBulkUpdateJob(req);

		mockMvc.perform(get(API_BASE + "/" + jobId)
						.header("Authorization", authHeaderValue(adminAccessToken)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.result.executionMode").value("SCHEDULED"))
				.andExpect(jsonPath("$.result.status").value("PENDING"));

		assertBulkUpdateHeader(jdbcTemplate, jobId, "SCHEDULED", "PENDING");
		assertProductHqPrice(jdbcTemplate, testProductId, originalHqPrice);
		assertThat(countChangeLogs(jdbcTemplate, jobId)).isZero();
	}

	@Test
	@DisplayName("예약 작업 도래 후 실행 — change_log 적재")
	void processDueScheduled_executesAndWritesChangeLog() throws Exception {
		long newHqPrice = pickDistinctHqPrice(originalHqPrice);
		LocalDateTime scheduledAt = LocalDateTime.now().plusHours(2);
		ProductBulkUpdateCreateReq req = validScheduledRequest(testProductId, newHqPrice, scheduledAt);

		long jobId = createBulkUpdateJob(req);
		setScheduledAtInPast(jdbcTemplate, jobId);

		productBulkUpdateService.processDueScheduledBulkUpdates();

		mockMvc.perform(get(API_BASE + "/" + jobId)
						.header("Authorization", authHeaderValue(adminAccessToken)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.result.status").value("COMPLETED"));

		assertBulkUpdateHeader(jdbcTemplate, jobId, "SCHEDULED", "COMPLETED");
		assertTargetStatus(jdbcTemplate, jobId, testProductId, "SUCCESS");
		assertProductHqPrice(jdbcTemplate, testProductId, newHqPrice);
		assertThat(countChangeLogs(jdbcTemplate, jobId)).isGreaterThan(0);
	}

	@Test
	@DisplayName("예약 PENDING 작업 취소 — status=CANCELLED")
	void cancelPendingScheduled_success() throws Exception {
		long newHqPrice = pickDistinctHqPrice(originalHqPrice);
		LocalDateTime scheduledAt = LocalDateTime.now().plusHours(2);
		ProductBulkUpdateCreateReq req = validScheduledRequest(testProductId, newHqPrice, scheduledAt);

		long jobId = createBulkUpdateJob(req);

		mockMvc.perform(delete(API_BASE + "/" + jobId)
						.header("Authorization", authHeaderValue(adminAccessToken)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath(ResponseFields.CODE).value(Codes.SUCCESS))
				.andExpect(jsonPath(ResponseFields.MESSAGE).value("삭제되었습니다."));

		mockMvc.perform(get(API_BASE + "/" + jobId)
						.header("Authorization", authHeaderValue(adminAccessToken)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.result.status").value("CANCELLED"));

		assertBulkUpdateHeader(jdbcTemplate, jobId, "SCHEDULED", "CANCELLED");

		Integer fieldCount = jdbcTemplate.queryForObject(
				"SELECT COUNT(*) FROM product_bulk_update_field WHERE product_bulk_update_id = ?",
				Integer.class,
				jobId);
		Integer targetCount = jdbcTemplate.queryForObject(
				"SELECT COUNT(*) FROM product_bulk_update_target WHERE product_bulk_update_id = ?",
				Integer.class,
				jobId);
		assertThat(fieldCount).isEqualTo(1);
		assertThat(targetCount).isEqualTo(1);
	}

	@Test
	@DisplayName("완료된 작업 취소 — 400 E000016")
	void cancelCompletedJob_returnsInvalidCondition() throws Exception {
		long newHqPrice = pickDistinctHqPrice(originalHqPrice);
		ProductBulkUpdateCreateReq req = validImmediateRequest(testProductId, newHqPrice);

		long jobId = createBulkUpdateJob(req);

		mockMvc.perform(delete(API_BASE + "/" + jobId)
						.header("Authorization", authHeaderValue(adminAccessToken)))
				.andDo(print())
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath(ResponseFields.CODE).value(Codes.INVALID_CONDITION))
				.andExpect(jsonPath(ResponseFields.MESSAGE).exists());
	}

	@Test
	@DisplayName("예약 PENDING 작업 즉시 실행 — 동일 ID 유지, 새 헤더 없음")
	void executePendingScheduled_keepsSameJobId() throws Exception {
		long newHqPrice = pickDistinctHqPrice(originalHqPrice);
		LocalDateTime scheduledAt = LocalDateTime.now().plusHours(2);
		ProductBulkUpdateCreateReq req = validScheduledRequest(testProductId, newHqPrice, scheduledAt);

		long jobId = createBulkUpdateJob(req);

		Integer beforeCount = jdbcTemplate.queryForObject(
				"SELECT COUNT(*) FROM product_bulk_update",
				Integer.class);

		mockMvc.perform(post(API_BASE + "/" + jobId + "/execute")
						.header("Authorization", authHeaderValue(adminAccessToken)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath(ResponseFields.CODE).value(Codes.SUCCESS))
				.andExpect(jsonPath(ResponseFields.MESSAGE).value("즉시 적용되었습니다."));

		Integer afterCount = jdbcTemplate.queryForObject(
				"SELECT COUNT(*) FROM product_bulk_update",
				Integer.class);
		assertThat(afterCount).isEqualTo(beforeCount);

		mockMvc.perform(get(API_BASE + "/" + jobId)
						.header("Authorization", authHeaderValue(adminAccessToken)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.result.status").value("COMPLETED"));

		assertBulkUpdateHeader(jdbcTemplate, jobId, "SCHEDULED", "COMPLETED");
		assertTargetStatus(jdbcTemplate, jobId, testProductId, "SUCCESS");
		assertProductHqPrice(jdbcTemplate, testProductId, newHqPrice);
	}

	@Test
	@DisplayName("목록 기간 필터 — IMMEDIATE 건도 started_at/created_at 기준으로 포함")
	void listDateFilter_includesImmediateByExecutionAt() throws Exception {
		long newHqPrice = pickDistinctHqPrice(originalHqPrice);
		ProductBulkUpdateCreateReq req = validImmediateRequest(testProductId, newHqPrice);
		long jobId = createBulkUpdateJob(req);

		String today = java.time.LocalDate.now().toString();

		MvcResult listResult = mockMvc.perform(get(API_BASE)
						.header("Authorization", authHeaderValue(adminAccessToken))
						.param("startDate", today)
						.param("endDate", today)
						.param("pageNo", "1")
						.param("limit", "100"))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath(ResponseFields.CODE).value(Codes.SUCCESS))
				.andReturn();

		JsonNode list = objectMapper.readTree(listResult.getResponse().getContentAsString())
				.path("result")
				.path("list");
		boolean found = false;
		for (JsonNode item : list) {
			if (item.path("productBulkUpdateId").asLong() == jobId) {
				found = true;
				break;
			}
		}
		assertThat(found).as("IMMEDIATE 작업이 수행일 기간 필터에 포함되어야 함").isTrue();
	}

	@Test
	@DisplayName("비관리자 등록 — 403 E403")
	void nonAdmin_returns403() throws Exception {
		long newHqPrice = pickDistinctHqPrice(originalHqPrice);
		ProductBulkUpdateCreateReq req = validImmediateRequest(testProductId, newHqPrice);

		mockMvc.perform(post(API_BASE)
						.header("Authorization", authHeaderValue(storeAccessToken))
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isForbidden())
				.andExpect(jsonPath(ResponseFields.CODE).value(Codes.FORBIDDEN))
				.andExpect(jsonPath(ResponseFields.MESSAGE).exists());
	}

	private long createBulkUpdateJob(ProductBulkUpdateCreateReq req) throws Exception {
		MvcResult result = mockMvc.perform(post(API_BASE)
						.header("Authorization", authHeaderValue(adminAccessToken))
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath(ResponseFields.CODE).value(Codes.SUCCESS))
				.andExpect(jsonPath(ResponseFields.MESSAGE).value("등록되었습니다."))
				.andExpect(jsonPath(ResponseFields.RESULT).isNumber())
				.andReturn();

		JsonNode root = objectMapper.readTree(result.getResponse().getContentAsString());
		return root.get("result").asLong();
	}

	/** 기존 hq_price와 다른 값 선택 (change_log 생성 보장) */
	private static long pickDistinctHqPrice(Long current) {
		long base = current != null ? current : 100_000L;
		return base + 1;
	}
}
