package com.hanahearing.experience;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.doReturn;

import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.experience.dto.model.ExperienceAcceptanceData;
import com.hanahearing.experience.dto.model.ExperienceDetailData;
import com.hanahearing.experience.dto.model.InsertExperienceItemData;
import com.hanahearing.experience.dto.request.InsertExperienceReq;
import com.hanahearing.experience.dto.request.RequestExperiencePaymentReq;
import com.hanahearing.experience.dto.request.UpdateExperienceReq;
import com.hanahearing.experience.dto.response.GetExperiencePresaleListRes;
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

/** 체험 선결제(inventory_id NULL) 등록·목록·결제 통합 테스트 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("local")
@Transactional
@DisplayName("체험 선결제 통합 테스트")
class ExperiencePresaleIntegrationTest {

	private static final long CUSTOMER_ID = 52721L;
	private static final long MANAGER_ID = 15L;
	private static final long FRANCHISE_ID = 2L;
	private static final long PRODUCT_ID = 5358L;
	private static final long DEPOSIT = 11L;
	private static final long SALE_PRICE = 22L;

	@Autowired
	private ExperienceService experienceService;

	@Autowired
	private JdbcTemplate jdbcTemplate;

	@SpyBean
	private SmsUtil smsUtil;

	@BeforeEach
	void setUp() {
		assertThat(CUSTOMER_ID).isGreaterThan(0L);
		assertThat(MANAGER_ID).isGreaterThan(0L);
		assertThat(FRANCHISE_ID).isGreaterThan(0L);
		assertThat(PRODUCT_ID).isGreaterThan(0L);

		doReturn(MessageSendRes.builder().resultCode("1").message("success").msgId("TEST_MSG_ID").build())
				.when(smsUtil).sendSmsMessage(any(SmsSendReq.class), any(), any(), any());
		doReturn(null).when(smsUtil).getSmsReserveMessageMsgIdOne(anyString(), anyLong());
	}

	@Test
	@DisplayName("선결제 등록 시 experience_detail.inventory_id NULL + presale 목록 포함")
	void presaleInsert_and_list() {
		InsertExperienceReq insertReq = InsertExperienceReq.builder()
				.customerId(CUSTOMER_ID)
				.managerId(MANAGER_ID)
				.franchiseId(FRANCHISE_ID)
				.receiptAt(LocalDate.now())
				.experienceStartAt(LocalDate.now())
				.experienceEndAt(LocalDate.now().plusMonths(1))
				.experienceType("EXP")
				.remark("체험 선결제 통합테스트")
				.price(0L)
				.experienceAcceptance(emptyAcceptance())
				.itemDataList(List.of(
						InsertExperienceItemData.builder()
								.inventoryId(null)
								.productId(PRODUCT_ID)
								.side("")
								.color("")
								.build()
				))
				.build();

		experienceService.insertExperience(insertReq, null, null, null, null);
		long experienceId = insertReq.getExperienceId();
		assertThat(experienceId).isGreaterThan(0L);

		// 선수금 0원 자동 결제: paid_at + 결제 이력 1건(0원)이 함께 생성되어야 카드 UI가 2차(판매) 구간으로 전환된다.
		Map<String, Object> experienceRow = jdbcTemplate.queryForMap(
				"SELECT paid_at FROM experience WHERE experience_id = ?", experienceId);
		assertThat(experienceRow.get("paid_at")).isNotNull();

		List<Map<String, Object>> paymentRows = jdbcTemplate.queryForList(
				"SELECT total_amount, is_deleted FROM sales_purchase_history "
						+ "WHERE ref_table_name = 'experience' AND ref_table_pk = ? AND type = 4",
				experienceId);
		assertThat(paymentRows).hasSize(1);
		assertThat(((Number) paymentRows.get(0).get("total_amount")).doubleValue()).isEqualTo(0.0);
		assertThat(paymentRows.get(0).get("is_deleted")).isEqualTo(false);

		List<Map<String, Object>> detailRows = jdbcTemplate.queryForList(
				"SELECT experience_detail_id, inventory_id FROM experience_detail WHERE experience_id = ?",
				experienceId);
		assertThat(detailRows).hasSize(1);
		assertThat(detailRows.get(0).get("inventory_id")).isNull();

		long experienceDetailId = ((Number) detailRows.get(0).get("experience_detail_id")).longValue();

		User user = User.builder()
				.userId((int) MANAGER_ID)
				.franchiseIds(List.of((int) FRANCHISE_ID))
				.build();

		GetExperiencePresaleListRes presaleRes = experienceService.getExperiencePresaleList(
				user, (int) FRANCHISE_ID, null, null, List.of(), 1, 50);

		assertThat(presaleRes.getData().stream()
				.anyMatch(p -> experienceDetailId == p.getExperienceDetailId()))
				.isTrue();

		GetExperiencePresaleListRes excluded = experienceService.getExperiencePresaleList(
				user, (int) FRANCHISE_ID, null, null, List.of(experienceDetailId), 1, 50);

		assertThat(excluded.getData().stream()
				.noneMatch(p -> experienceDetailId == p.getExperienceDetailId()))
				.isTrue();
	}

	@Test
	@DisplayName("선결제 체험: 선수금 + 잔액 2차 결제 시 sale_at 완료 (선수금을 판매 납부에 포함)")
	void presale_depositThenSaleBalance_completesSale() {
		long experienceId = insertPresaleWithSalePrice();
		requestFirstPayment(experienceId, DEPOSIT);
		requestFollowUpCashPayment(experienceId, SALE_PRICE - DEPOSIT);

		ExperienceDetailData detail = experienceService.getExperienceDetail(experienceId);
		assertThat(detail.getSaleAt()).as("판매 완료 시 saleAt").isNotNull();
		assertThat(detail.getSaleAmount()).isEqualTo(SALE_PRICE);

		double sumPaid = sumActiveTotalAmount(experienceId);
		assertThat(sumPaid).as("누적 결제액 = 판매가").isEqualTo((double) SALE_PRICE);
	}

	@Test
	@DisplayName("선결제 체험: 2차에 판매가 전액 결제 시 미수금 초과 예외 (E170009)")
	void presale_secondPaymentFullSalePrice_rejected() {
		long experienceId = insertPresaleWithSalePrice();
		requestFirstPayment(experienceId, DEPOSIT);

		double paid = (double) SALE_PRICE;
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

		assertThatThrownBy(() -> experienceService.requestExperiencePayment(req))
				.isInstanceOf(CommonException.class)
				.satisfies(e -> assertThat(((CommonException) e).getCode())
						.isEqualTo(ExceptionCode.EXPERIENCE_PAYMENT_AMOUNT_EXCEEDS_UNPAID.getCode()));

		assertThat(experienceService.getExperienceDetail(experienceId).getSaleAt()).isNull();
	}

	/** 선결제 체험 등록 + 품목 판매가 반영 */
	private long insertPresaleWithSalePrice() {
		InsertExperienceReq insertReq = InsertExperienceReq.builder()
				.customerId(CUSTOMER_ID)
				.managerId(MANAGER_ID)
				.franchiseId(FRANCHISE_ID)
				.receiptAt(LocalDate.now())
				.experienceStartAt(LocalDate.now())
				.experienceEndAt(LocalDate.now().plusMonths(1))
				.experienceType("EXP")
				.remark("선결제 결제 통합테스트")
				.price(DEPOSIT)
				.experienceAcceptance(emptyAcceptance())
				.itemDataList(List.of(
						InsertExperienceItemData.builder()
								.inventoryId(null)
								.productId(PRODUCT_ID)
								.side("")
								.color("")
								.build()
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
				.remark("선결제 판매가 입력")
				.experienceAcceptance(inserted.getExperienceAcceptance())
				.itemDataList(List.of(
						InsertExperienceItemData.builder()
								.inventoryId(null)
								.productId(PRODUCT_ID)
								.side("")
								.color("")
								.payAmount(SALE_PRICE)
								.build()
				))
				.build();
		experienceService.updateExperience(updateReq, null, null, null, null);
		return experienceId;
	}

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

	private double sumActiveTotalAmount(long experienceId) {
		Number sum = jdbcTemplate.queryForObject(
				"SELECT COALESCE(SUM(total_amount), 0) FROM sales_purchase_history "
						+ "WHERE ref_table_name = 'experience' AND ref_table_pk = ? AND is_deleted = FALSE",
				Number.class, experienceId);
		return sum != null ? sum.doubleValue() : 0.0;
	}

	private static ExperienceAcceptanceData emptyAcceptance() {
		return ExperienceAcceptanceData.builder().build();
	}

	@Test
	@DisplayName("현장청음(ONSITE)은 inventory_id NULL이어도 선결제 목록에서 제외")
	void onsite_excluded_from_presale_list() {
		InsertExperienceReq insertReq = InsertExperienceReq.builder()
				.customerId(CUSTOMER_ID)
				.managerId(MANAGER_ID)
				.franchiseId(FRANCHISE_ID)
				.receiptAt(LocalDate.now())
				.experienceStartAt(LocalDate.now())
				.experienceEndAt(LocalDate.now())
				.experienceType("EXP")
				.remark("현장청음 선결제 제외 통합테스트")
				.price(0L)
				.experienceAcceptance(emptyAcceptance())
				.itemDataList(List.of(
						InsertExperienceItemData.builder()
								.inventoryId(null)
								.productId(PRODUCT_ID)
								.side("")
								.color("")
								.build()
				))
				.build();

		experienceService.insertExperience(insertReq, null, null, null, null);
		long experienceId = insertReq.getExperienceId();

		List<Map<String, Object>> detailRows = jdbcTemplate.queryForList(
				"SELECT experience_detail_id FROM experience_detail WHERE experience_id = ?",
				experienceId);
		assertThat(detailRows).hasSize(1);
		long experienceDetailId = ((Number) detailRows.get(0).get("experience_detail_id")).longValue();

		// 현장청음은 재고 없이 카드만 등록 — 타입만 ONSITE로 바꿔 선결제 후보 제외를 검증
		jdbcTemplate.update(
				"UPDATE experience SET experience_type = 'ONSITE' WHERE experience_id = ?",
				experienceId);

		User user = User.builder()
				.userId((int) MANAGER_ID)
				.franchiseIds(List.of((int) FRANCHISE_ID))
				.build();

		GetExperiencePresaleListRes presaleRes = experienceService.getExperiencePresaleList(
				user, (int) FRANCHISE_ID, null, null, List.of(), 1, 50);

		assertThat(presaleRes.getData().stream()
				.noneMatch(p -> experienceDetailId == p.getExperienceDetailId()))
				.isTrue();
	}
}
