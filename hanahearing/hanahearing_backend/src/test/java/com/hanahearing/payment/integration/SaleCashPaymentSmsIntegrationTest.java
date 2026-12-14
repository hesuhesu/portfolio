package com.hanahearing.payment.integration;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doReturn;

import com.hanahearing.domain.FranchiseAligoInfo;
import com.hanahearing.exception.CommonException;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.sms.aligo.dto.request.SmsSendReq;
import com.hanahearing.sms.aligo.dto.response.MessageSendRes;
import com.hanahearing.sms.scheduled.dto.request.GetSmsScheduledFormReq;
import com.hanahearing.sms.scheduled.service.SmsScheduledService;
import com.hanahearing.sale.dto.request.RequestSalePaymentReq;
import com.hanahearing.sale.dto.response.GetSaleDetailRes;
import com.hanahearing.sale.service.SaleService;
import com.hanahearing.sms.SmsUtil;
import com.hanahearing.van.dto.model.PaymentItemData;
import java.util.List;
import java.util.Map;
import java.util.Objects;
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
@DisplayName("판매 현금결제 및 예약문자 통합테스트")
class SaleCashPaymentSmsIntegrationTest {

	/**
	 * TODO: 아래 값을 테스트 대상 판매 ID로 수정해서 사용하세요.
	 */
	private static final long TEST_SALE_ID = 69530L;

	@Autowired
	private SaleService saleService;

	@Autowired
	private SmsUtil smsUtil;

	@Autowired
	private FranchiseMapper franchiseMapper;

	@Autowired
	private SmsScheduledService smsScheduledService;

	@Autowired
	private JdbcTemplate jdbcTemplate;

	@SpyBean
	private SmsUtil smsUtilSpy;

	@BeforeEach
	void setUp() {
		// 외부 Aligo HTTP 호출을 우회하되, sendSmsReserveMessage의 DB insert 경로는 유지한다.
		doReturn(MessageSendRes.builder()
				.resultCode("1")
				.message("success")
				.msgId("TEST_MSG_ID")
				.build())
				.when(smsUtilSpy)
				.sendSmsMessage(any(SmsSendReq.class), any(), any(), any());
	}

	@Test
	@DisplayName("현금결제 후 상태 전이 및 C/W 예약문자 생성 검증")
	void requestSalePayment_cash_withSmsReservation() {
		long saleId = TEST_SALE_ID;
		assertThat(saleId)
				.withFailMessage("TEST_SALE_ID를 실제 판매 ID로 수정해주세요.")
				.isGreaterThan(0L);

		GetSaleDetailRes before = saleService.getSaleDetail(saleId);

		double totalAmount = PaymentIntegrationTestHelper.parseAmount(before.getPayData().getTotalAmount());
		double paidAmount = PaymentIntegrationTestHelper.parseAmount(before.getPayData().getPaidAmount());
		double unpaidAmount = PaymentIntegrationTestHelper.parseAmount(before.getPayData().getUnpaidAmount());

		assertThat(unpaidAmount)
				.withFailMessage("미수금이 0 이하입니다. 결제 가능한 판매 ID를 세팅해주세요. saleId=%s", saleId)
				.isGreaterThan(0.0);

		boolean shouldBecomePaid = paidAmount + unpaidAmount >= totalAmount;

		Long franchiseId = Long.valueOf(before.getBasicData().getFranchiseId());
		FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);
		boolean hasAligo = franchiseAligoInfo != null;

		boolean hasHearingAid = before.getItemDataList().stream()
				.anyMatch(item -> item.getProductDetailData() != null
						&& Objects.equals(item.getProductDetailData().getCategoryId(), 1));
		boolean hasWarrantyTarget = before.getItemDataList().stream()
				.anyMatch(item -> item.getProductDetailData() != null
						&& Objects.equals(item.getProductDetailData().getCategoryId(), 1)
						&& item.getWarrantyPeriod() >= 3);

		boolean hasCustomerPhone = before.getBasicData().getCustomerId() != null
				&& !before.getBasicData().getCustomerId().equals(0L)
				&& before.getBasicData().getCustomerPhoneNumber() != null
				&& !before.getBasicData().getCustomerPhoneNumber().isBlank();

		boolean cEnabled = isSmsEnabled(franchiseId.intValue(), "C");
		boolean wEnabled = isSmsEnabled(franchiseId.intValue(), "W");

		List<String> beforeC = smsUtil.getSmsReserveMessageMsgId("C", saleId);
		List<String> beforeW = smsUtil.getSmsReserveMessageMsgId("W", saleId);
		List<Map<String, Object>> beforePaymentRows =
				PaymentIntegrationTestHelper.getSalesPurchaseHistoryRows(jdbcTemplate, "sale", saleId);
		List<Map<String, Object>> beforeSmsRowsC =
				PaymentIntegrationTestHelper.getActiveSmsRows(jdbcTemplate, "C", saleId);
		List<Map<String, Object>> beforeSmsRowsW =
				PaymentIntegrationTestHelper.getActiveSmsRows(jdbcTemplate, "W", saleId);

		RequestSalePaymentReq req = RequestSalePaymentReq.builder()
				.saleId(saleId)
				.paymentType(2) // 현금
				.installmentMonth("00")
				.paidAmount(unpaidAmount)
				.paidAmountNoTax(unpaidAmount)
				.paidAmountTax(0.0)
				.requestPaymentReceiveData(null)
				.registeredBy(1)
				.isSkipSend(false)
				.build();

		String message = saleService.requestSalePayment(req);
		assertThat(message).isEqualTo("결제되었습니다.");

		GetSaleDetailRes after = saleService.getSaleDetail(saleId);
		List<PaymentItemData> beforeItems = before.getPayData().getPayItemDataList();
		List<PaymentItemData> afterItems = after.getPayData().getPayItemDataList();
		List<Map<String, Object>> afterPaymentRows =
				PaymentIntegrationTestHelper.getSalesPurchaseHistoryRows(jdbcTemplate, "sale", saleId);

		assertThat(PaymentIntegrationTestHelper.activePaymentCount(afterItems))
				.as("결제 완료 히스토리 건수")
				.isEqualTo(PaymentIntegrationTestHelper.activePaymentCount(beforeItems) + 1);
		assertThat(afterPaymentRows)
				.as("DB 결제 이력 row 건수")
				.hasSize(beforePaymentRows.size() + 1);

		Map<String, Object> insertedPaymentRow = afterPaymentRows.get(afterPaymentRows.size() - 1);
		PaymentIntegrationTestHelper.assertInsertedPaymentRowMatches(
				insertedPaymentRow,
				"sale",
				saleId,
				unpaidAmount,
				2,
				"00",
				unpaidAmount,
				0.0);

		if (shouldBecomePaid) {
			assertThat(after.getBasicData().getSaleStatus()).isEqualTo("PAID");
		} else {
			assertThat(after.getBasicData().getSaleStatus()).isEqualTo("INPROGRESS");
		}
		assertThat(PaymentIntegrationTestHelper.getSaleStatus(jdbcTemplate, saleId))
				.as("판매 상태 DB/응답 일치")
				.isEqualTo(after.getBasicData().getSaleStatus());

		double afterPaidAmount = PaymentIntegrationTestHelper.parseAmount(after.getPayData().getPaidAmount());
		assertThat(afterPaidAmount)
				.as("응답 결제금액 합계 반영")
				.isEqualTo(paidAmount + unpaidAmount);

		List<String> afterC = smsUtil.getSmsReserveMessageMsgId("C", saleId);
		List<String> afterW = smsUtil.getSmsReserveMessageMsgId("W", saleId);
		List<Map<String, Object>> afterSmsRowsC =
				PaymentIntegrationTestHelper.getActiveSmsRows(jdbcTemplate, "C", saleId);
		List<Map<String, Object>> afterSmsRowsW =
				PaymentIntegrationTestHelper.getActiveSmsRows(jdbcTemplate, "W", saleId);
		assertThat(afterSmsRowsC).hasSize(afterC.size());
		assertThat(afterSmsRowsW).hasSize(afterW.size());

		// 판매가 PAID가 되면서 Aligo/보청기/템플릿활성/연락처 조건이 맞을 때만 C/W 예약문자가 증가해야 한다.
		if (shouldBecomePaid && hasAligo && hasHearingAid && cEnabled && hasCustomerPhone) {
			assertThat(PaymentIntegrationTestHelper.sizeOf(afterC))
					.as("점검 문자(C) 예약 생성")
					.isGreaterThan(PaymentIntegrationTestHelper.sizeOf(beforeC));
			assertThat(afterSmsRowsC.size())
					.as("C 예약문자 DB 증가")
					.isGreaterThan(beforeSmsRowsC.size());
		} else {
			assertThat(PaymentIntegrationTestHelper.sizeOf(afterC))
					.as("점검 문자(C) 예약 미생성")
					.isEqualTo(PaymentIntegrationTestHelper.sizeOf(beforeC));
			assertThat(afterSmsRowsC.size())
					.as("C 예약문자 DB 미증가")
					.isEqualTo(beforeSmsRowsC.size());
		}

		if (shouldBecomePaid && hasAligo && hasWarrantyTarget && wEnabled && hasCustomerPhone) {
			assertThat(PaymentIntegrationTestHelper.sizeOf(afterW))
					.as("보증 문자(W) 예약 생성")
					.isGreaterThan(PaymentIntegrationTestHelper.sizeOf(beforeW));
			assertThat(afterSmsRowsW.size())
					.as("W 예약문자 DB 증가")
					.isGreaterThan(beforeSmsRowsW.size());
		} else {
			assertThat(PaymentIntegrationTestHelper.sizeOf(afterW))
					.as("보증 문자(W) 예약 미생성")
					.isEqualTo(PaymentIntegrationTestHelper.sizeOf(beforeW));
			assertThat(afterSmsRowsW.size())
					.as("W 예약문자 DB 미증가")
					.isEqualTo(beforeSmsRowsW.size());
		}
	}

	private boolean isSmsEnabled(Integer franchiseId, String type) {
		try {
			return Boolean.TRUE.equals(smsScheduledService.getSmsScheduledForm(
					GetSmsScheduledFormReq.builder()
							.franchiseId(franchiseId)
							.type(type)
							.build()).getIsEnable());
		} catch (CommonException e) {
			// 해당 타입 예약문구가 없거나 조회 실패하면 '미활성'으로 간주한다.
			return false;
		}
	}
}

