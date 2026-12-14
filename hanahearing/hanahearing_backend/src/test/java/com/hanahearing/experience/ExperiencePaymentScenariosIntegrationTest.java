package com.hanahearing.experience;

import static com.hanahearing.orders.OrdersApiTestHelper.Headers;
import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.hanahearing.experience.dto.model.ExperienceAcceptanceData;
import com.hanahearing.experience.dto.model.ExperienceDetailData;
import com.hanahearing.experience.dto.model.InsertExperienceItemData;
import com.hanahearing.experience.dto.request.CancelExperiencePaymentReq;
import com.hanahearing.experience.dto.request.InsertExperienceReq;
import com.hanahearing.experience.dto.request.RequestExperiencePaymentReq;
import com.hanahearing.experience.dto.request.UpdateExperienceReq;
import com.hanahearing.experience.service.ExperienceService;
import com.hanahearing.testsupport.IntegrationTestAuthSupport;
import com.hanahearing.sms.SmsUtil;
import com.hanahearing.sms.aligo.dto.request.SmsSendReq;
import com.hanahearing.sms.aligo.dto.response.MessageSendRes;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.StreamSupport;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.SpyBean;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.core.env.Environment;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

/**
 * 체험 분할 결제·취소·재결제 시나리오 및 고객/매출 통계 API 검증.
 * 상수는 로컬 DB에 맞게 {@link ExperienceDetailStructureIntegrationTest}와 동일하게 맞춘다.
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("local")
@Transactional
@DisplayName("체험 분할 결제 및 Customer/Stat API 통합 테스트")
class ExperiencePaymentScenariosIntegrationTest {

	// ── TODO: 실제 데이터로 유지 (ExperienceDetailStructureIntegrationTest 와 동일 권장) ──
	private static final long CUSTOMER_ID        = 52721L;
	private static final long MANAGER_ID       = 15L;
	private static final long FRANCHISE_ID     = 2L;

	private static final long LEFT_INVENTORY_ID  = 2065L;
	private static final long LEFT_PRODUCT_ID    = 5358L;
	private static final long RIGHT_INVENTORY_ID = 2086L;
	private static final long RIGHT_PRODUCT_ID   = 5358L;

	private static final long DEPOSIT          = 100_000L;
	private static final long LEFT_SALE_PRICE  = 600_000L;
	private static final long RIGHT_SALE_PRICE = 550_000L;
	/** 품목 판매가 합 = 선수금 제외 잔액의 기준 */
	private static final long ITEM_SALE_TOTAL  = LEFT_SALE_PRICE + RIGHT_SALE_PRICE;
	/** 선수금 납부 후 잔여 판매 잔액 */
	private static final long SALE_BALANCE_AFTER_DEPOSIT = ITEM_SALE_TOTAL - DEPOSIT;
	// ──────────────────────────────────────────────────────────────

	@Autowired
	private ExperienceService experienceService;

	@Autowired
	private JdbcTemplate jdbcTemplate;

	@Autowired
	private WebApplicationContext webApplicationContext;

	@Autowired
	private Environment environment;

	@LocalServerPort
	private int port;

	@SpyBean
	private SmsUtil smsUtil;

	private ObjectMapper objectMapper;
	private String accessToken;
	private String servletContextPath;
	private final HttpClient httpClient = HttpClient.newHttpClient();

	@BeforeEach
	void setUp() throws Exception {
		assertThat(CUSTOMER_ID).isGreaterThan(0L);
		assertThat(MANAGER_ID).isGreaterThan(0L);
		assertThat(FRANCHISE_ID).isGreaterThan(0L);
		assertThat(LEFT_INVENTORY_ID).isGreaterThan(0L);
		assertThat(RIGHT_INVENTORY_ID).isGreaterThan(0L);

		Mockito.doReturn(MessageSendRes.builder().resultCode("1").message("success").msgId("TEST_MSG_ID").build())
				.when(smsUtil)
				.sendSmsMessage(any(SmsSendReq.class), any(), any(), any());
		Mockito.doReturn(null).when(smsUtil).getSmsReserveMessageMsgIdOne(anyString(), anyLong());

		objectMapper = new ObjectMapper().registerModule(new JavaTimeModule());
		servletContextPath = IntegrationTestAuthSupport.resolveServletContextPath(
				environment, webApplicationContext);
		if (servletContextPath.isEmpty()) {
			servletContextPath = "/hanahearing";
		}
		accessToken = IntegrationTestAuthSupport.getTestuserStoreAccessTokenHttp(
				URI.create("http://localhost:" + port + servletContextPath + "/api/auth/login"));
	}

	@Test
	@DisplayName("1) 선수금 + 판매 잔액 2회 분할 — 총 3번 결제로 판매 완료")
	void threePayments_depositThenTwoSaleInstallments_completesSale() {
		long experienceId = insertAndUpdateSalePrices();
		// 선수금은 1회 전액만 허용되므로 1차는 DEPOSIT 한 번에 납부
		requestFirstPayment(experienceId, DEPOSIT);

		long half = SALE_BALANCE_AFTER_DEPOSIT / 2;
		long rest = SALE_BALANCE_AFTER_DEPOSIT - half;
		requestFollowUpCashPayment(experienceId, half);
		requestFollowUpCashPayment(experienceId, rest);

		assertThat(listActiveHistoryIds(experienceId)).as("활성 결제 3건").hasSize(3);
		ExperienceDetailData detail = experienceService.getExperienceDetail(experienceId);
		assertThat(detail.getSaleAt()).as("판매 완료 시 saleAt").isNotNull();
		assertThat(detail.getSaleAmount()).isEqualTo(ITEM_SALE_TOTAL);

		double sumPaid = sumActiveTotalAmount(experienceId);
		assertThat(sumPaid).as("누적 결제액 = 품목 총 판매가").isEqualTo((double) ITEM_SALE_TOTAL);
	}

	@Test
	@DisplayName("2) 선수금 + 분할 2회 완납 후 마지막 건 취소 → 동액 재결제로 완료")
	void twoSalePartsThenCancelLast_thenRepay_completesSale() {
		long experienceId = insertAndUpdateSalePrices();
		requestFirstPayment(experienceId, DEPOSIT);

		long firstPart = 300_000L;
		long secondPart = SALE_BALANCE_AFTER_DEPOSIT - firstPart;
		requestFollowUpCashPayment(experienceId, firstPart);
		requestFollowUpCashPayment(experienceId, secondPart);

		assertThat(experienceService.getExperienceDetail(experienceId).getSaleAt()).isNotNull();

		long lastHistoryId = lastActiveHistoryId(experienceId);
		experienceService.cancelExperiencePayment(CancelExperiencePaymentReq.builder()
				.experienceId(experienceId)
				.salesPurchaseHistoryId(lastHistoryId)
				.paymentType("2")
				.requestPaymentReceiveData(null)
				.build());

		ExperienceDetailData afterCancel = experienceService.getExperienceDetail(experienceId);
		assertThat(afterCancel.getSaleAt()).as("마지막 취소 후 판매 해제").isNull();
		assertThat(afterCancel.getSaleAmount()).as("sale_amount 초기화").isNull();

		requestFollowUpCashPayment(experienceId, secondPart);
		assertThat(experienceService.getExperienceDetail(experienceId).getSaleAt()).as("재결제 후 판매 완료").isNotNull();
	}

	@Test
	@DisplayName("3) 선수금 후 잔액 일시 완납 → 해당 건 취소 → 2회 분할로 다시 완납")
	void fullSalePayment_thenCancel_thenTwoInstallments_completesSale() {
		long experienceId = insertAndUpdateSalePrices();
		requestFirstPayment(experienceId, DEPOSIT);
		requestFollowUpCashPayment(experienceId, SALE_BALANCE_AFTER_DEPOSIT);

		long saleHistoryId = lastActiveHistoryId(experienceId);
		experienceService.cancelExperiencePayment(CancelExperiencePaymentReq.builder()
				.experienceId(experienceId)
				.salesPurchaseHistoryId(saleHistoryId)
				.paymentType("2")
				.requestPaymentReceiveData(null)
				.build());

		assertThat(experienceService.getExperienceDetail(experienceId).getSaleAt()).isNull();

		long half = SALE_BALANCE_AFTER_DEPOSIT / 2;
		long rest = SALE_BALANCE_AFTER_DEPOSIT - half;
		requestFollowUpCashPayment(experienceId, half);
		requestFollowUpCashPayment(experienceId, rest);

		assertThat(experienceService.getExperienceDetail(experienceId).getSaleAt()).isNotNull();
		assertThat(listActiveHistoryIds(experienceId)).hasSize(3);
	}

	@Test
	@Transactional(propagation = Propagation.NOT_SUPPORTED)
	@DisplayName("4) GET /api/customer/{id} — customerHearingAidList warrantyPeriod·salePrice·saleDate")
	void getCustomerApi_hearingAidList_hasSaleFields() throws Exception {
		long experienceId = insertAndUpdateSalePrices();
		requestFirstPayment(experienceId, DEPOSIT);
		long half = SALE_BALANCE_AFTER_DEPOSIT / 2;
		requestFollowUpCashPayment(experienceId, half);
		requestFollowUpCashPayment(experienceId, SALE_BALANCE_AFTER_DEPOSIT - half);

		JsonNode root = getAuthenticatedJson("/api/customer/" + CUSTOMER_ID);
		JsonNode list = root.path("result").path("customerHearingAidList");
		assertThat(list.isArray()).isTrue();

		List<JsonNode> forExperience = StreamSupport.stream(list.spliterator(), false)
				.filter(n -> n.path("experienceId").asLong(0L) == experienceId)
				.toList();
		assertThat(forExperience).as("해당 체험 보청기 행").isNotEmpty();
		for (JsonNode aid : forExperience) {
			assertThat(aid.path("warrantyPeriod").isMissingNode() ? null : aid.get("warrantyPeriod").asInt())
					.as("warrantyPeriod")
					.isPositive();
			assertThat(aid.path("salePrice").asText("")).as("salePrice").isNotBlank();
			assertThat(aid.path("saleDate").isMissingNode() ? null : aid.get("saleDate").asText(null))
					.as("saleDate")
					.isNotBlank();
		}
	}

	@Test
	@DisplayName("분할 판매 1회 후 PUT으로 품목 합 증가 시 experience.sale_amount가 품목 합과 동기화된다")
	void updateExperience_afterPartialSalePayment_syncsSaleAmountToItemSum() {
		long experienceId = insertAndUpdateSalePrices();
		requestFirstPayment(experienceId, DEPOSIT);
		long half = SALE_BALANCE_AFTER_DEPOSIT / 2;
		requestFollowUpCashPayment(experienceId, half);

		assertThat(experienceService.getExperienceDetail(experienceId).getSaleAmount())
				.as("첫 판매 분할 후 sale_amount = 품목 합")
				.isEqualTo(ITEM_SALE_TOTAL);

		long bump = 50_000L;
		long newLeft = LEFT_SALE_PRICE + bump;
		long newRight = RIGHT_SALE_PRICE + bump;
		long expectedSaleTotal = newLeft + newRight;

		ExperienceDetailData beforeUpdate = experienceService.getExperienceDetail(experienceId);
		UpdateExperienceReq updateReq = UpdateExperienceReq.builder()
				.experienceId(experienceId)
				.receiptAt(LocalDate.now())
				.experienceStartAt(LocalDate.now())
				.experienceEndAt(LocalDate.now().plusMonths(1))
				.experienceType("EXP")
				.remark("판매가 상향 PUT")
				.experienceAcceptance(beforeUpdate.getExperienceAcceptance())
				.itemDataList(List.of(
						InsertExperienceItemData.builder()
								.inventoryId(LEFT_INVENTORY_ID).productId(LEFT_PRODUCT_ID)
								.side("Lt").color("베이지").payAmount(newLeft).build(),
						InsertExperienceItemData.builder()
								.inventoryId(RIGHT_INVENTORY_ID).productId(RIGHT_PRODUCT_ID)
								.side("Rt").color("베이지").payAmount(newRight).build()
				))
				.build();
		experienceService.updateExperience(updateReq, null, null, null, null);

		Long saleAmountDb = jdbcTemplate.queryForObject(
				"SELECT sale_amount FROM experience WHERE experience_id = ?",
				Long.class, experienceId);
		assertThat(saleAmountDb).as("PUT 후 sale_amount = 새 품목 합").isEqualTo(expectedSaleTotal);
		assertThat(experienceService.getExperienceDetail(experienceId).getSaleAmount())
				.isEqualTo(expectedSaleTotal);
	}

	@Test
	@Transactional(propagation = Propagation.NOT_SUPPORTED)
	@DisplayName("5) GET /api/stat/turnover/merged — 체험 결제 매출 행 포함(is_deleted=false)")
	void getTurnoverMergedApi_includesExperiencePayments() throws Exception {
		long experienceId = insertAndUpdateSalePrices();
		requestFirstPayment(experienceId, DEPOSIT);
		requestFollowUpCashPayment(experienceId, SALE_BALANCE_AFTER_DEPOSIT);

		List<Long> expectedIds = listActiveHistoryIds(experienceId);
		assertThat(expectedIds).hasSize(2);

		String today = LocalDate.now().toString();
		String url = "/api/stat/turnover/merged"
				+ "?franchiseId=" + FRANCHISE_ID
				+ "&startAt=" + today
				+ "&endAt=" + today
				+ "&type=2"
				+ "&pageNo=1"
				+ "&limit=500";

		JsonNode root = getAuthenticatedJson(url);
		JsonNode dataList = root.path("result").path("dataList");
		assertThat(dataList.isArray()).isTrue();

		List<Long> returnedIds = StreamSupport.stream(dataList.spliterator(), false)
				.map(n -> n.path("salesPurchaseHistoryId").asLong())
				.filter(id -> id > 0)
				.toList();

		for (Long id : expectedIds) {
			assertThat(returnedIds).as("매출 상세에 historyId=%s 포함", id).contains(id);
		}
	}

	// ── 시나리오 공통: 등록 + 판매가 반영 ─────────────────────────────

	/** embedded server + Bearer 토큰으로 GET JSON 조회 */
	private JsonNode getAuthenticatedJson(String apiPath) throws Exception {
		HttpRequest request = HttpRequest.newBuilder()
				.uri(URI.create("http://localhost:" + port
						+ IntegrationTestAuthSupport.apiPath(servletContextPath, apiPath)))
				.header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
				.header("Accept", MediaType.APPLICATION_JSON_VALUE)
				.GET()
				.build();
		HttpResponse<String> response = httpClient.send(
				request, HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
		assertThat(response.statusCode()).as("GET %s", apiPath).isEqualTo(200);
		JsonNode root = objectMapper.readTree(response.body());
		assertThat(root.path("code").asText()).isEqualTo("0000");
		return root;
	}

	private long insertAndUpdateSalePrices() {
		InsertExperienceReq insertReq = InsertExperienceReq.builder()
				.customerId(CUSTOMER_ID)
				.managerId(MANAGER_ID)
				.franchiseId(FRANCHISE_ID)
				.receiptAt(LocalDate.now())
				.experienceStartAt(LocalDate.now())
				.experienceEndAt(LocalDate.now().plusMonths(1))
				.experienceType("EXP")
				.remark("분할결제 통합테스트")
				.price(DEPOSIT)
				.experienceAcceptance(ExperienceAcceptanceData.builder().build())
				.itemDataList(List.of(
						InsertExperienceItemData.builder()
								.inventoryId(LEFT_INVENTORY_ID).productId(LEFT_PRODUCT_ID)
								.side("Lt").color("베이지").build(),
						InsertExperienceItemData.builder()
								.inventoryId(RIGHT_INVENTORY_ID).productId(RIGHT_PRODUCT_ID)
								.side("Rt").color("베이지").build()
				))
				.build();

		experienceService.insertExperience(insertReq, null, null, null, null);
		long experienceId = insertReq.getExperienceId();
		assertThat(experienceId).isGreaterThan(0L);

		ExperienceDetailData inserted = experienceService.getExperienceDetail(experienceId);
		UpdateExperienceReq updateReq = UpdateExperienceReq.builder()
				.experienceId(experienceId)
				.receiptAt(LocalDate.now())
				.experienceStartAt(LocalDate.now())
				.experienceEndAt(LocalDate.now().plusMonths(1))
				.experienceType("EXP")
				.remark("판매가 입력")
				.experienceAcceptance(inserted.getExperienceAcceptance())
				.itemDataList(List.of(
						InsertExperienceItemData.builder()
								.inventoryId(LEFT_INVENTORY_ID).productId(LEFT_PRODUCT_ID)
								.side("Lt").color("베이지").payAmount(LEFT_SALE_PRICE).build(),
						InsertExperienceItemData.builder()
								.inventoryId(RIGHT_INVENTORY_ID).productId(RIGHT_PRODUCT_ID)
								.side("Rt").color("베이지").payAmount(RIGHT_SALE_PRICE).build()
				))
				.build();
		experienceService.updateExperience(updateReq, null, null, null, null);
		return experienceId;
	}

	/** 1차 선수금: saleAmount 미포함 → 선수금 구간 미수금 검증 */
	private void requestFirstPayment(long experienceId, long depositAmount) {
		ExperienceDetailData detail = experienceService.getExperienceDetail(experienceId);
		String taxType = detail.getItemDataList().get(0).getTaxType();
		boolean zeroTax = taxType != null && "Z".equalsIgnoreCase(taxType.trim());
		double paid = (double) depositAmount;
		double noTax = zeroTax ? paid : 0.0;
		double taxAmt = zeroTax ? 0.0 : paid;

		RequestExperiencePaymentReq req = RequestExperiencePaymentReq.builder()
				.experienceId(experienceId)
				.paymentType(2)
				.installmentMonth("00")
				.paidAmount(paid)
				.paidAmountNoTax(noTax)
				.paidAmountTax(taxAmt)
				.isSkipSend(true)
				.saleAmount(null)
				.requestPaymentReceiveData(null)
				.registeredBy((int) MANAGER_ID)
				.build();
		assertThat(experienceService.requestExperiencePayment(req)).isEqualTo("결제되었습니다.");
	}

	/** 2차 이상 현금: 미수금 분할 (saleAmount는 서비스가 DB에 반영한 뒤에는 불필요) */
	private void requestFollowUpCashPayment(long experienceId, long amount) {
		double paid = (double) amount;
		RequestExperiencePaymentReq req = RequestExperiencePaymentReq.builder()
				.experienceId(experienceId)
				.paymentType(2)
				.installmentMonth("00")
				.paidAmount(paid)
				.paidAmountNoTax(paid)
				.paidAmountTax(0.0)
				.isSkipSend(true)
				.saleAmount(null)
				.requestPaymentReceiveData(null)
				.registeredBy((int) MANAGER_ID)
				.build();
		assertThat(experienceService.requestExperiencePayment(req)).isEqualTo("결제되었습니다.");
	}

	private List<Long> listActiveHistoryIds(long experienceId) {
		return jdbcTemplate.queryForList(
				"SELECT sales_purchase_history_id FROM sales_purchase_history "
						+ "WHERE ref_table_name = 'experience' AND ref_table_pk = ? AND is_deleted = FALSE "
						+ "ORDER BY sales_purchase_history_id",
				Long.class, experienceId);
	}

	private double sumActiveTotalAmount(long experienceId) {
		Number sum = jdbcTemplate.queryForObject(
				"SELECT COALESCE(SUM(total_amount), 0) FROM sales_purchase_history "
						+ "WHERE ref_table_name = 'experience' AND ref_table_pk = ? AND is_deleted = FALSE",
				Number.class, experienceId);
		return sum != null ? sum.doubleValue() : 0.0;
	}

	/** occurred_at/ID 순으로 마지막 활성 결제 행 (취소 대상 지정용) */
	private long lastActiveHistoryId(long experienceId) {
		List<Long> ids = listActiveHistoryIds(experienceId);
		assertThat(ids).as("활성 결제 이력").isNotEmpty();
		return ids.get(ids.size() - 1);
	}
}
