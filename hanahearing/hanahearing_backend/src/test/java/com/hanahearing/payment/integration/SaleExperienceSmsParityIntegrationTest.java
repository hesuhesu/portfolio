package com.hanahearing.payment.integration;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doReturn;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.experience.dto.model.ExperienceDetailData;
import com.hanahearing.experience.dto.request.RequestExperiencePaymentReq;
import com.hanahearing.experience.service.ExperienceService;
import com.hanahearing.sale.dto.request.RequestSalePaymentReq;
import com.hanahearing.sale.dto.response.GetSaleDetailRes;
import com.hanahearing.sale.service.SaleService;
import com.hanahearing.sms.SmsUtil;
import com.hanahearing.sms.aligo.dto.request.SmsSendReq;
import com.hanahearing.sms.aligo.dto.response.MessageSendRes;
import com.hanahearing.van.dto.model.PaymentItemData;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.SpyBean;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@ActiveProfiles("local")
@Transactional
@DisplayName("판매/체험 예약문자 DB 반영 동등성 통합테스트")
class SaleExperienceSmsParityIntegrationTest {

	/**
	 * TODO: 비교 가능한 데이터로 교체하세요.
	 * - 판매: 이번 결제로 PAID가 되며 보청기 C/W 조건이 유사한 건
	 * - 체험: 2차+ 완납으로 saleAt이 세팅되는 건
	 */
	private static final long TEST_SALE_ID = 69530L;
	private static final long TEST_EXPERIENCE_ID = 129L;

	@Autowired
	private SaleService saleService;

	@Autowired
	private ExperienceService experienceService;

	@Autowired
	private CustomerService customerService;

	@Autowired
	private JdbcTemplate jdbcTemplate;

	@SpyBean
	private SmsUtil smsUtilSpy;

	@BeforeEach
	void setUp() {
		// 외부 Aligo HTTP는 차단하고 DB insert 경로만 유지한다.
		doReturn(MessageSendRes.builder()
				.resultCode("1")
				.message("success")
				.msgId("TEST_MSG_ID")
				.build())
				.when(smsUtilSpy)
				.sendSmsMessage(any(SmsSendReq.class), any(), any(), any());
	}

	@Test
	@DisplayName("판매/체험 결제 후 예약문자 DB 증가 결과(판매 C/W, 체험 C2/W2)가 동일한 방향으로 반영된다")
	void compareSaleAndExperienceSmsPersistenceParity() {
		long saleId = TEST_SALE_ID;
		long experienceId = TEST_EXPERIENCE_ID;

		GetSaleDetailRes saleBefore = saleService.getSaleDetail(saleId);
		ExperienceDetailData experienceBefore = experienceService.getExperienceDetail(experienceId);

		// 예약문자 parity 비교는 판매 PAID 전이와 체험 saleAt 전이를 같은 시점으로 맞춰야 의미가 있다.
		double saleTotalAmount = PaymentIntegrationTestHelper.parseAmount(saleBefore.getPayData().getTotalAmount());
		double salePaidAmount = PaymentIntegrationTestHelper.parseAmount(saleBefore.getPayData().getPaidAmount());
		double saleUnpaidAmount = PaymentIntegrationTestHelper.parseAmount(saleBefore.getPayData().getUnpaidAmount());
		assertThat(saleUnpaidAmount).isGreaterThan(0.0);
		assertThat(salePaidAmount + saleUnpaidAmount >= saleTotalAmount)
				.withFailMessage("판매 건은 이번 결제로 PAID가 되어야 parity 비교가 가능합니다. saleId=%s", saleId)
				.isTrue();

		double depositAmount = experienceBefore.getItemDataList().stream()
				.mapToDouble(item -> item.getPayAmount() == null ? 0.0 : item.getPayAmount())
				.sum();
		double alreadyPaid = experienceBefore.getPaymentItemInfo().stream()
				.filter(item -> !item.isPayStatus())
				.mapToDouble(PaymentItemData::getPayAmount)
				.sum();
		boolean isFirstExperiencePayment =
				PaymentIntegrationTestHelper.activePaymentCount(experienceBefore.getPaymentItemInfo()) == 0;
		assertThat(isFirstExperiencePayment)
				.withFailMessage("체험 건은 2차+ 완납 결제여야 parity 비교가 가능합니다. experienceId=%s", experienceId)
				.isFalse();

		Double experiencePaidAmount;
		Long experienceSaleAmount = null;
		if (experienceBefore.getSaleAmount() != null) {
			experiencePaidAmount = experienceBefore.getSaleAmount() - alreadyPaid;
		} else {
			long targetSaleAmount = Math.max((long) Math.ceil(depositAmount), (long) Math.ceil(alreadyPaid + 1000));
			experienceSaleAmount = targetSaleAmount;
			experiencePaidAmount = targetSaleAmount - alreadyPaid;
		}
		assertThat(experiencePaidAmount).isGreaterThan(0.0);

		List<Map<String, Object>> saleBeforeSmsC =
				PaymentIntegrationTestHelper.getActiveSmsRowsAllColumns(jdbcTemplate, "C", saleId);
		List<Map<String, Object>> saleBeforeSmsW =
				PaymentIntegrationTestHelper.getActiveSmsRowsAllColumns(jdbcTemplate, "W", saleId);
		List<Map<String, Object>> experienceBeforeSmsC =
				PaymentIntegrationTestHelper.getActiveSmsRowsAllColumns(jdbcTemplate, "C2", experienceId);
		List<Map<String, Object>> experienceBeforeSmsW =
				PaymentIntegrationTestHelper.getActiveSmsRowsAllColumns(jdbcTemplate, "W2", experienceId);

		RequestSalePaymentReq salePaymentReq = RequestSalePaymentReq.builder()
				.saleId(saleId)
				.paymentType(2)
				.installmentMonth("00")
				.paidAmount(saleUnpaidAmount)
				.paidAmountNoTax(saleUnpaidAmount)
				.paidAmountTax(0.0)
				.requestPaymentReceiveData(null)
				.registeredBy(1)
				.isSkipSend(false)
				.build();

		RequestExperiencePaymentReq experiencePaymentReq = RequestExperiencePaymentReq.builder()
				.experienceId(experienceId)
				.paymentType(2)
				.installmentMonth("00")
				.paidAmount(experiencePaidAmount)
				.paidAmountNoTax(experiencePaidAmount)
				.paidAmountTax(0.0)
				.isSkipSend(false)
				.saleAmount(experienceSaleAmount)
				.requestPaymentReceiveData(null)
				.registeredBy(1)
				.build();

		assertThat(saleService.requestSalePayment(salePaymentReq)).isEqualTo("결제되었습니다.");
		assertThat(experienceService.requestExperiencePayment(experiencePaymentReq)).isEqualTo("결제되었습니다.");

		List<Map<String, Object>> saleAfterSmsC =
				PaymentIntegrationTestHelper.getActiveSmsRowsAllColumns(jdbcTemplate, "C", saleId);
		List<Map<String, Object>> saleAfterSmsW =
				PaymentIntegrationTestHelper.getActiveSmsRowsAllColumns(jdbcTemplate, "W", saleId);
		List<Map<String, Object>> experienceAfterSmsC =
				PaymentIntegrationTestHelper.getActiveSmsRowsAllColumns(jdbcTemplate, "C2", experienceId);
		List<Map<String, Object>> experienceAfterSmsW =
				PaymentIntegrationTestHelper.getActiveSmsRowsAllColumns(jdbcTemplate, "W2", experienceId);

		// 결제 전/후 스냅샷 diff로 신규 생성 행만 추출해 판매/체험 저장값을 직접 비교할 수 있게 출력한다.
		List<Map<String, Object>> saleNewSmsC =
				PaymentIntegrationTestHelper.extractNewRows(saleBeforeSmsC, saleAfterSmsC);
		List<Map<String, Object>> saleNewSmsW =
				PaymentIntegrationTestHelper.extractNewRows(saleBeforeSmsW, saleAfterSmsW);
		List<Map<String, Object>> experienceNewSmsC =
				PaymentIntegrationTestHelper.extractNewRows(experienceBeforeSmsC, experienceAfterSmsC);
		List<Map<String, Object>> experienceNewSmsW =
				PaymentIntegrationTestHelper.extractNewRows(experienceBeforeSmsW, experienceAfterSmsW);

		System.out.print(PaymentIntegrationTestHelper.formatRowsForDebug("[SALE][C]", saleNewSmsC));
		System.out.print(PaymentIntegrationTestHelper.formatRowsForDebug("[SALE][W]", saleNewSmsW));
		System.out.print(PaymentIntegrationTestHelper.formatRowsForDebug("[EXPERIENCE][C2]", experienceNewSmsC));
		System.out.print(PaymentIntegrationTestHelper.formatRowsForDebug("[EXPERIENCE][W2]", experienceNewSmsW));

		boolean saleCGenerated = saleAfterSmsC.size() > saleBeforeSmsC.size();
		boolean experienceCGenerated = experienceAfterSmsC.size() > experienceBeforeSmsC.size();
		boolean saleWGenerated = saleAfterSmsW.size() > saleBeforeSmsW.size();
		boolean experienceWGenerated = experienceAfterSmsW.size() > experienceBeforeSmsW.size();

		assertThat(experienceCGenerated)
				.as("C 예약문자 DB 반영 parity (판매 vs 체험)")
				.isEqualTo(saleCGenerated);
		assertThat(experienceWGenerated)
				.as("W 예약문자 DB 반영 parity (판매 vs 체험)")
				.isEqualTo(saleWGenerated);

		// 새로 생성된 예약문자는 type/ref_id가 대상 도메인의 키를 정확히 참조해야 한다.
		if (saleCGenerated) {
			Map<String, Object> latestSaleC = saleAfterSmsC.get(saleAfterSmsC.size() - 1);
			assertThat(latestSaleC.get("type")).isEqualTo("C");
			assertThat(PaymentIntegrationTestHelper.asLong(latestSaleC.get("ref_id"))).isEqualTo(saleId);
			assertThat(latestSaleC.get("deleted_at")).isNull();
		}
		if (experienceCGenerated) {
			Map<String, Object> latestExperienceC = experienceAfterSmsC.get(experienceAfterSmsC.size() - 1);
			assertThat(latestExperienceC.get("type")).isEqualTo("C2");
			assertThat(PaymentIntegrationTestHelper.asLong(latestExperienceC.get("ref_id"))).isEqualTo(experienceId);
			assertThat(latestExperienceC.get("deleted_at")).isNull();
		}
		if (saleWGenerated) {
			Map<String, Object> latestSaleW = saleAfterSmsW.get(saleAfterSmsW.size() - 1);
			assertThat(latestSaleW.get("type")).isEqualTo("W");
			assertThat(PaymentIntegrationTestHelper.asLong(latestSaleW.get("ref_id"))).isEqualTo(saleId);
			assertThat(latestSaleW.get("deleted_at")).isNull();
		}
		if (experienceWGenerated) {
			Map<String, Object> latestExperienceW = experienceAfterSmsW.get(experienceAfterSmsW.size() - 1);
			assertThat(latestExperienceW.get("type")).isEqualTo("W2");
			assertThat(PaymentIntegrationTestHelper.asLong(latestExperienceW.get("ref_id"))).isEqualTo(experienceId);
			assertThat(latestExperienceW.get("deleted_at")).isNull();
		}

		// 비교 데이터의 연락처 조건이 다르면 parity가 틀린 것처럼 보일 수 있어 원인을 함께 드러낸다.
		boolean saleHasPhone = saleBefore.getBasicData().getCustomerPhoneNumber() != null
				&& !saleBefore.getBasicData().getCustomerPhoneNumber().isBlank();
		boolean experienceHasPhone = Optional.ofNullable(
				customerService.getCustomerDetail(experienceBefore.getCustomerId()).getCustomerPhoneNumberList())
				.map(list -> !list.isEmpty())
				.orElse(false);
		boolean saleHasHearingAid = saleBefore.getItemDataList().stream()
				.anyMatch(item -> item.getProductDetailData() != null
						&& Objects.equals(item.getProductDetailData().getCategoryId(), 1));
		boolean experienceHasHearingAid = experienceBefore.getItemDataList().stream()
				.anyMatch(item -> item.getProductDetailData() != null
						&& Objects.equals(item.getProductDetailData().getCategoryId(), 1));
		boolean saleHasWarrantyTarget = saleBefore.getItemDataList().stream()
				.anyMatch(item -> item.getProductDetailData() != null
						&& Objects.equals(item.getProductDetailData().getCategoryId(), 1)
						&& item.getWarrantyPeriod() >= 3);
		boolean experienceHasWarrantyTarget = experienceBefore.getItemDataList().stream()
				.anyMatch(item -> item.getProductDetailData() != null
						&& Objects.equals(item.getProductDetailData().getCategoryId(), 1)
						&& Optional.ofNullable(item.getProductDetailData().getWarrantyPeriod()).orElse(0) >= 3);

		// parity 비교는 두 도메인의 입력 조건(연락처/보청기/보증 대상)이 유사할 때만 의미가 있다.
		assumeTrue(Objects.equals(saleHasPhone, experienceHasPhone)
						&& Objects.equals(saleHasHearingAid, experienceHasHearingAid)
						&& Objects.equals(saleHasWarrantyTarget, experienceHasWarrantyTarget),
				"판매/체험 비교 대상의 예약문자 조건이 달라 parity 비교를 스킵합니다. 데이터셋을 맞춰 재실행하세요.");
	}
}
