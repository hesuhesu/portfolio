package com.hanahearing.experience;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doReturn;

import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.domain.CustomerHearingAid;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.experience.dto.model.ExperienceDetailData;
import com.hanahearing.experience.dto.model.ExperienceDetailItemData;
import com.hanahearing.experience.dto.model.InsertExperienceItemData;
import com.hanahearing.experience.dto.request.CancelExperiencePaymentReq;
import com.hanahearing.experience.dto.request.InsertExperienceReq;
import com.hanahearing.experience.dto.request.RequestExperiencePaymentReq;
import com.hanahearing.experience.dto.request.UpdateExperienceReq;
import com.hanahearing.experience.service.ExperienceService;
import com.hanahearing.sms.SmsUtil;
import com.hanahearing.sms.aligo.dto.request.SmsSendReq;
import com.hanahearing.sms.aligo.dto.response.MessageSendRes;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.SpyBean;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("local")
@Transactional
@DisplayName("experience_detail 구조 개선 통합 테스트")
class ExperienceDetailStructureIntegrationTest {

	// ── TODO: 아래 상수를 실제 데이터로 채워주세요 ──────────────────
	private static final long CUSTOMER_ID        = 52721L; // ← 실제 customer_id
	private static final long MANAGER_ID         = 15L; // ← 실제 user_id
	private static final long FRANCHISE_ID       = 2L; // ← 실제 franchise_id

	private static final long LEFT_INVENTORY_ID  = 2065L; // ← Lt 귀 inventory_id (미대여)
	private static final long LEFT_PRODUCT_ID    = 5358L; // ← Lt 귀 product_id (보청기)
	private static final long RIGHT_INVENTORY_ID = 2086L; // ← Rt 귀 inventory_id (미대여)
	private static final long RIGHT_PRODUCT_ID   = 5358L; // ← Rt 귀 product_id (보청기)

	private static final long DEPOSIT            = 100_000L;   // 선수금 (experience.price)
	private static final long SALE_AMOUNT        = 1_150_000L; // 최종 판매 금액
	private static final long LEFT_SALE_PRICE    = 600_000L;   // Lt 판매가
	private static final long RIGHT_SALE_PRICE   = 550_000L;   // Rt 판매가
	// ──────────────────────────────────────────────────────────────

	@Autowired
	private ExperienceService experienceService;

	@Autowired
	private CustomerService customerService;

	@Autowired
	private JdbcTemplate jdbcTemplate;

	@SpyBean
	private SmsUtil smsUtil;

	@BeforeEach
	void setUp() {
		assertThat(CUSTOMER_ID).withFailMessage("CUSTOMER_ID를 실제 값으로 채워주세요.").isGreaterThan(0L);
		assertThat(MANAGER_ID).withFailMessage("MANAGER_ID를 실제 값으로 채워주세요.").isGreaterThan(0L);
		assertThat(FRANCHISE_ID).withFailMessage("FRANCHISE_ID를 실제 값으로 채워주세요.").isGreaterThan(0L);
		assertThat(LEFT_INVENTORY_ID).withFailMessage("LEFT_INVENTORY_ID를 실제 값으로 채워주세요.").isGreaterThan(0L);
		assertThat(LEFT_PRODUCT_ID).withFailMessage("LEFT_PRODUCT_ID를 실제 값으로 채워주세요.").isGreaterThan(0L);
		assertThat(RIGHT_INVENTORY_ID).withFailMessage("RIGHT_INVENTORY_ID를 실제 값으로 채워주세요.").isGreaterThan(0L);
		assertThat(RIGHT_PRODUCT_ID).withFailMessage("RIGHT_PRODUCT_ID를 실제 값으로 채워주세요.").isGreaterThan(0L);

		// SMS 외부 전송 차단
		doReturn(MessageSendRes.builder().resultCode("1").message("success").msgId("TEST_MSG_ID").build())
				.when(smsUtil).sendSmsMessage(any(SmsSendReq.class), any(), any(), any());
	}

	@Test
	@DisplayName("등록 → 판매가 미입력 결제 예외 → 수정(판매가 입력) → 전액 결제 → 고객 보청기 목록 → 결제 취소 E2E")
	void fullScenario() {

		// ============================================================
		// STEP 1: 체험 등록 — 상품 2개, payAmount 없이
		// ============================================================
		InsertExperienceReq insertReq = InsertExperienceReq.builder()
				.customerId(CUSTOMER_ID)
				.managerId(MANAGER_ID)
				.franchiseId(FRANCHISE_ID)
				.receiptAt(LocalDate.now())
				.experienceStartAt(LocalDate.now())
				.experienceEndAt(LocalDate.now().plusMonths(1))
				.experienceType("EXP")
				.remark("experience_detail 구조 개선 테스트")
				.price(DEPOSIT)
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
		assertThat(experienceId).as("등록 후 experienceId 채워짐").isGreaterThan(0L);

		// ── 등록 후 DB 검증 ──────────────────────────────────────
		List<Map<String, Object>> detailRows = queryDetailRows(experienceId);
		assertThat(detailRows).as("2개 아이템 등록").hasSize(2);
		for (Map<String, Object> row : detailRows) {
			assertThat(row.get("pay_amount"))
					.as("[등록] pay_amount = 0 (판매가 미입력 기본값)")
					.isEqualTo(0L);
			assertThat(row.get("warranty_period"))
					.as("[등록] warranty_period 자동 설정 (product에서)")
					.isNotNull();
			assertThat(row.get("tax_type"))
					.as("[등록] tax_type 자동 설정 (product에서)")
					.isNotNull();
		}

		// ── 서비스 조회 검증 ─────────────────────────────────────
		ExperienceDetailData detail = experienceService.getExperienceDetail(experienceId);
		assertThat(detail.getItemDataList()).as("[조회] 아이템 2개").hasSize(2);
		for (ExperienceDetailItemData item : detail.getItemDataList()) {
			assertThat(item.getWarrantyPeriod()).as("[조회] warrantyPeriod 존재").isNotNull();
			assertThat(item.getTaxType()).as("[조회] taxType 존재").isNotNull();
			// serialNumber: inventory JOIN으로 조회, NPE 없어야 함
			item.getSerialNumber(); // null 허용, 필드 접근 가능 확인
		}

		// ============================================================
		// STEP 2: 전액 결제 시도 — pay_amount=NULL 상태 → E170017 예외
		// ============================================================
		assertThatThrownBy(() -> experienceService.requestExperiencePayment(
				buildPaymentReq(experienceId, (double) SALE_AMOUNT, SALE_AMOUNT)))
				.as("[결제 예외] 판매가 미입력 시 E170017")
				.isInstanceOf(CommonException.class)
				.satisfies(e -> assertThat(((CommonException) e).getCode())
						.isEqualTo(ExceptionCode.EXPERIENCE_SALE_PRICE_NOT_SET.getCode()));

		// ── 예외 후 DB 상태 불변 확인 ────────────────────────────
		assertThat(queryExperienceRow(experienceId).get("sale_at"))
				.as("[결제 예외 후] sale_at 여전히 NULL")
				.isNull();

		// ============================================================
		// STEP 3: 체험 수정 — itemDataList.payAmount로 판매가 입력
		// ============================================================
		UpdateExperienceReq updateReq = UpdateExperienceReq.builder()
				.experienceId(experienceId)
				.receiptAt(LocalDate.now())
				.experienceStartAt(LocalDate.now())
				.experienceEndAt(LocalDate.now().plusMonths(1))
				.experienceType("EXP")
				.remark("판매가 입력 수정")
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

		// ── 수정 후 DB 검증 ──────────────────────────────────────
		assertThat(queryDetailRows(experienceId)).as("[수정 후] 여전히 2개 아이템").hasSize(2);
		assertThat(getPayAmountBySide(experienceId, "Lt"))
				.as("[수정 후] Lt pay_amount = LEFT_SALE_PRICE")
				.isEqualTo(LEFT_SALE_PRICE);
		assertThat(getPayAmountBySide(experienceId, "Rt"))
				.as("[수정 후] Rt pay_amount = RIGHT_SALE_PRICE")
				.isEqualTo(RIGHT_SALE_PRICE);
		for (Map<String, Object> row : queryDetailRows(experienceId)) {
			assertThat(row.get("warranty_period")).as("[수정 후] warranty_period 유지").isNotNull();
			assertThat(row.get("tax_type")).as("[수정 후] tax_type 유지").isNotNull();
		}

		// ============================================================
		// STEP 4: 전액 결제 — 판매가 입력 완료 후 성공
		// ============================================================
		String payResult = experienceService.requestExperiencePayment(
				buildPaymentReq(experienceId, (double) SALE_AMOUNT, SALE_AMOUNT));
		assertThat(payResult).as("[결제] 성공 메시지").isEqualTo("결제되었습니다.");

		// ── 결제 완료 후 DB 검증 ─────────────────────────────────
		Map<String, Object> afterPay = queryExperienceRow(experienceId);
		assertThat(afterPay.get("sale_at")).as("[결제 후] sale_at 설정").isNotNull();
		assertThat(afterPay.get("paid_at")).as("[결제 후] paid_at 설정").isNotNull();
		assertThat(afterPay.get("sale_amount")).as("[결제 후] sale_amount 저장").isNotNull();

		assertThat(queryCustomerHearingAidRows(experienceId))
				.as("[결제 후] customer_hearing_aid 생성")
				.isNotEmpty();

		// STEP 4b: 체험 판매 건 보청기 시리얼 수정 → inventory 동기화
		List<CustomerHearingAid> aidsForInvSync = customerService.getCustomerHearingAidList(CUSTOMER_ID).stream()
				.filter(aid -> Long.valueOf(experienceId).equals(aid.getExperienceId()))
				.toList();
		CustomerHearingAid ltAidForInvSync = aidsForInvSync.stream()
				.filter(a -> "Lt".equals(a.getSide()))
				.findFirst()
				.orElseThrow(() -> new AssertionError("Lt customer_hearing_aid 없음"));
		String newSerialForInvSync = "INV-SYNC-" + System.nanoTime();
		ltAidForInvSync.setSerialNumber(newSerialForInvSync);
		customerService.updateCustomerHearingAid(ltAidForInvSync);
		String invSerialAfterUpdate = jdbcTemplate.queryForObject(
				"SELECT serial_number FROM inventory WHERE inventory_id = ?",
				String.class, LEFT_INVENTORY_ID);
		assertThat(invSerialAfterUpdate)
				.as("[보청기 수정 후] inventory.serial_number 동기화 (체험 판매 건)")
				.isEqualTo(newSerialForInvSync);

		List<Map<String, Object>> historyRows = queryPaymentHistoryRows(experienceId);
		assertThat(historyRows).as("[결제 후] 결제 이력 1건").hasSize(1);
		assertThat(historyRows.get(0).get("is_deleted"))
				.as("[결제 후] is_deleted = false")
				.isEqualTo(false);

		// ============================================================
		// STEP 5: 고객 보청기 목록 — warrantyPeriod / salePrice 핵심 검증
		// ============================================================
		List<CustomerHearingAid> experienceAids = customerService
				.getCustomerHearingAidList(CUSTOMER_ID).stream()
				.filter(aid -> Long.valueOf(experienceId).equals(aid.getExperienceId()))
				.toList();

		assertThat(experienceAids).as("[고객 보청기] 체험 판매 건 포함").isNotEmpty();
		for (CustomerHearingAid aid : experienceAids) {
			assertThat(aid.getWarrantyPeriod())
					.as("[고객 보청기] warrantyPeriod null → 실제 값 (핵심 검증)")
					.isNotNull().isGreaterThan(0);
			assertThat(aid.getSalePrice())
					.as("[고객 보청기] salePrice 존재")
					.isNotNull().isNotBlank();
			assertThat(aid.getSaleDate())
					.as("[고객 보청기] saleDate = experience.sale_at::date")
					.isNotNull();
		}

		// ============================================================
		// STEP 6: 결제 취소 — pay_amount(판매가) 유지 / 보청기 삭제
		// ============================================================
		long historyId = (Long) historyRows.get(0).get("sales_purchase_history_id");

		String cancelResult = experienceService.cancelExperiencePayment(
				CancelExperiencePaymentReq.builder()
						.experienceId(experienceId)
						.salesPurchaseHistoryId(historyId)
						.paymentType("2")
						.requestPaymentReceiveData(null)
						.build());
		assertThat(cancelResult).as("[취소] 성공 메시지").isEqualTo("결제 취소되었습니다.");

		// ── 취소 후 DB 검증 ──────────────────────────────────────
		assertThat(getPayAmountBySide(experienceId, "Lt"))
				.as("[취소 후] Lt pay_amount 유지")
				.isEqualTo(LEFT_SALE_PRICE);
		assertThat(getPayAmountBySide(experienceId, "Rt"))
				.as("[취소 후] Rt pay_amount 유지")
				.isEqualTo(RIGHT_SALE_PRICE);
		assertThat(queryCustomerHearingAidRows(experienceId))
				.as("[취소 후] customer_hearing_aid delete_flag = true")
				.allMatch(row -> Boolean.TRUE.equals(row.get("delete_flag")));

		Map<String, Object> canceledHistory = querySinglePaymentHistory(historyId);
		assertThat(canceledHistory.get("is_deleted"))
				.as("[취소 후] is_deleted = true").isEqualTo(true);
		assertThat(canceledHistory.get("cancelled_at"))
				.as("[취소 후] cancelled_at 설정").isNotNull();

		assertThat(queryExperienceRow(experienceId).get("sale_at"))
				.as("[취소 후] sale_at 초기화").isNull();
	}

	// ════════════════════════════════════════════════════════════════
	// Helper — DB 직접 조회
	// ════════════════════════════════════════════════════════════════

	private List<Map<String, Object>> queryDetailRows(long experienceId) {
		return jdbcTemplate.queryForList(
				"SELECT experience_detail_id, side, pay_amount, warranty_period, tax_type "
				+ "FROM experience_detail WHERE experience_id = ?", experienceId);
	}

	private Map<String, Object> queryExperienceRow(long experienceId) {
		return jdbcTemplate.queryForMap(
				"SELECT experience_id, sale_at, paid_at, sale_amount "
				+ "FROM experience WHERE experience_id = ?", experienceId);
	}

	private List<Map<String, Object>> queryCustomerHearingAidRows(long experienceId) {
		return jdbcTemplate.queryForList(
				"SELECT customer_hearing_aid_id, delete_flag "
				+ "FROM customer_hearing_aid WHERE experience_id = ?", experienceId);
	}

	private List<Map<String, Object>> queryPaymentHistoryRows(long experienceId) {
		return jdbcTemplate.queryForList(
				"SELECT sales_purchase_history_id, is_deleted, cancelled_at "
				+ "FROM sales_purchase_history "
				+ "WHERE ref_table_name = 'experience' AND ref_table_pk = ? "
				+ "ORDER BY occurred_at", experienceId);
	}

	private Map<String, Object> querySinglePaymentHistory(long historyId) {
		return jdbcTemplate.queryForMap(
				"SELECT sales_purchase_history_id, is_deleted, cancelled_at "
				+ "FROM sales_purchase_history WHERE sales_purchase_history_id = ?", historyId);
	}

	private long getPayAmountBySide(long experienceId, String side) {
		Long val = jdbcTemplate.queryForObject(
				"SELECT pay_amount FROM experience_detail WHERE experience_id = ? AND side = ?",
				Long.class, experienceId, side);
		assertThat(val).as(side + " pay_amount NULL (판매가 미저장)").isNotNull();
		return val;
	}

	private RequestExperiencePaymentReq buildPaymentReq(long experienceId, double amount, long saleAmount) {
		return RequestExperiencePaymentReq.builder()
				.experienceId(experienceId)
				.paidAmount(amount)
				.paidAmountNoTax(amount)
				.paidAmountTax(0.0)
				.paymentType(2)
				.installmentMonth("00")
				.saleAmount(saleAmount)
				.isSkipSend(true)
				.requestPaymentReceiveData(null)
				.registeredBy((int) MANAGER_ID)
				.build();
	}
}
