package com.hanahearing.payment.integration;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doReturn;

import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.domain.FranchiseAligoInfo;
import com.hanahearing.exception.CommonException;
import com.hanahearing.experience.dto.model.ExperienceDetailData;
import com.hanahearing.experience.dto.model.ExperienceDetailItemData;
import com.hanahearing.experience.dto.request.CancelExperiencePaymentReq;
import com.hanahearing.experience.dto.request.RequestExperiencePaymentReq;
import com.hanahearing.experience.service.ExperienceService;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.sms.SmsUtil;
import com.hanahearing.sms.aligo.dto.request.SmsSendReq;
import com.hanahearing.sms.aligo.dto.response.MessageSendRes;
import com.hanahearing.sms.scheduled.dto.request.GetSmsScheduledFormReq;
import com.hanahearing.sms.scheduled.service.SmsScheduledService;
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
@DisplayName("체험 현금결제 통합테스트")
class ExperienceCashPaymentIntegrationTest {

	/**
	 * TODO: 아래 값을 테스트 대상 체험 ID로 수정해서 사용하세요.
	 */
	private static final long TEST_EXPERIENCE_ID = 129L;

	@Autowired
	private ExperienceService experienceService;

	@Autowired
	private SmsScheduledService smsScheduledService;

	@Autowired
	private CustomerService customerService;

	@Autowired
	private FranchiseMapper franchiseMapper;

	@SpyBean
	private SmsUtil smsUtil;

	@Autowired
	private JdbcTemplate jdbcTemplate;

	@BeforeEach
	void setUp() {
		// 외부 Aligo HTTP는 차단하고, 예약문자 DB insert 경로는 유지한다.
		doReturn(MessageSendRes.builder()
				.resultCode("1")
				.message("success")
				.msgId("TEST_MSG_ID")
				.build())
				.when(smsUtil)
				.sendSmsMessage(any(SmsSendReq.class), any(), any(), any());
	}

	@Test
	@DisplayName("현금결제(isSkipSend=false) 후 상태 전이 및 C2/W2 예약문자 생성/취소 검증")
	void requestExperiencePayment_cash_withSkipSendFalse() {
		runCashPaymentScenario(false);
	}

	@Test
	@DisplayName("현금결제(isSkipSend=true) 시 C2/W2 예약문자 미생성 검증")
	void requestExperiencePayment_cash_withSkipSendTrue() {
		runCashPaymentScenario(true);
	}

	private void runCashPaymentScenario(boolean isSkipSend) {
		long experienceId = TEST_EXPERIENCE_ID;
		assertThat(experienceId)
				.withFailMessage("TEST_EXPERIENCE_ID를 실제 체험 ID로 수정해주세요.")
				.isGreaterThan(0L);

		ExperienceDetailData before = experienceService.getExperienceDetail(experienceId);

		double depositAmount = before.getItemDataList().stream()
				.mapToDouble(item -> item.getPayAmount() == null ? 0.0 : item.getPayAmount())
				.sum();
		double alreadyPaid = before.getPaymentItemInfo().stream()
				.filter(item -> !item.isPayStatus())
				.mapToDouble(PaymentItemData::getPayAmount)
				.sum();
		boolean isFirstPayment = PaymentIntegrationTestHelper.activePaymentCount(before.getPaymentItemInfo()) == 0;

		Double requestPaidAmount;
		Long requestSaleAmount = null;

		if (isFirstPayment) {
			requestPaidAmount = depositAmount;
		} else {
			// 2차+ 결제에서는 saleAmount 존재 여부에 따라 미수금 계산 기준이 달라지므로 분기 처리한다.
			if (before.getSaleAmount() != null) {
				double unpaid = before.getSaleAmount() - alreadyPaid;
				requestPaidAmount = unpaid;
			} else {
				long targetSaleAmount = Math.max((long) Math.ceil(depositAmount), (long) Math.ceil(alreadyPaid + 1000));
				requestSaleAmount = targetSaleAmount;
				requestPaidAmount = targetSaleAmount - alreadyPaid;
			}
		}

		assertThat(requestPaidAmount)
				.withFailMessage("결제 가능 금액이 0 이하입니다. 결제 가능한 체험 ID를 세팅해주세요. experienceId=%s", experienceId)
				.isGreaterThan(0.0);

		List<String> beforeC = smsUtil.getSmsReserveMessageMsgId("C2", experienceId);
		List<String> beforeW = smsUtil.getSmsReserveMessageMsgId("W2", experienceId);
		List<Map<String, Object>> beforePaymentRows =
				PaymentIntegrationTestHelper.getSalesPurchaseHistoryRows(jdbcTemplate, "experience", experienceId);
		List<Map<String, Object>> beforeSmsRowsC =
				PaymentIntegrationTestHelper.getActiveSmsRows(jdbcTemplate, "C2", experienceId);
		List<Map<String, Object>> beforeSmsRowsW =
				PaymentIntegrationTestHelper.getActiveSmsRows(jdbcTemplate, "W2", experienceId);

		Long franchiseId = before.getFranchiseId();
		FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);
		boolean hasAligo = franchiseAligoInfo != null;
		boolean hasHearingAid = before.getItemDataList().stream()
				.anyMatch(item -> item.getProductDetailData() != null
						&& Objects.equals(item.getProductDetailData().getCategoryId(), 1));
		boolean hasWarrantyTarget = before.getItemDataList().stream()
				.anyMatch(item -> item.getProductDetailData() != null
						&& Objects.equals(item.getProductDetailData().getCategoryId(), 1)
						&& Optional.ofNullable(item.getProductDetailData().getWarrantyPeriod()).orElse(0) >= 3);
		boolean hasCustomerPhone = Optional.ofNullable(customerService.getCustomerDetail(before.getCustomerId())
				.getCustomerPhoneNumberList())
				.map(list -> !list.isEmpty())
				.orElse(false);
		// 체험 C2/W2 발송 시 가맹점 문구·활성화는 판매 C/W 템플릿을 재사용한다.
		boolean cEnabled = isSmsEnabled(franchiseId.intValue(), "C");
		boolean wEnabled = isSmsEnabled(franchiseId.intValue(), "W");

		RequestExperiencePaymentReq req = RequestExperiencePaymentReq.builder()
				.experienceId(experienceId)
				.paymentType(2) // 현금
				.installmentMonth("00")
				.paidAmount(requestPaidAmount)
				.paidAmountNoTax(requestPaidAmount)
				.paidAmountTax(0.0)
				.isSkipSend(isSkipSend)
				.saleAmount(requestSaleAmount)
				.requestPaymentReceiveData(null)
				.registeredBy(1)
				.build();

		String message = experienceService.requestExperiencePayment(req);
		assertThat(message).isEqualTo("결제되었습니다.");

		ExperienceDetailData after = experienceService.getExperienceDetail(experienceId);
		List<Map<String, Object>> afterPaymentRows =
				PaymentIntegrationTestHelper.getSalesPurchaseHistoryRows(jdbcTemplate, "experience", experienceId);

		assertThat(PaymentIntegrationTestHelper.activePaymentCount(after.getPaymentItemInfo()))
				.as("결제 완료 히스토리 건수")
				.isEqualTo(PaymentIntegrationTestHelper.activePaymentCount(before.getPaymentItemInfo()) + 1);
		assertThat(afterPaymentRows)
				.as("DB 결제 이력 row 건수")
				.hasSize(beforePaymentRows.size() + 1);

		Map<String, Object> insertedPaymentRow = afterPaymentRows.get(afterPaymentRows.size() - 1);
		PaymentIntegrationTestHelper.assertInsertedPaymentRowMatches(
				insertedPaymentRow,
				"experience",
				experienceId,
				requestPaidAmount,
				2,
				"00",
				req.getPaidAmountNoTax(),
				req.getPaidAmountTax());

		if (isFirstPayment) {
			assertThat(after.getPaidAt()).as("1차 결제 시 paidAt 반영").isNotNull();
		}

		// 2차+에서 미수금을 전액 결제하도록 요청했으므로 saleAt이 설정되어야 한다.
		if (!isFirstPayment) {
			assertThat(after.getSaleAt()).as("판매 완료 시 saleAt 반영").isNotNull();
		}
		Map<String, Object> afterExperienceStatus =
				PaymentIntegrationTestHelper.getExperienceStatus(jdbcTemplate, experienceId);
		// DB는 timestamp, 응답은 LocalDateTime이라 날짜 기준으로 맞춰 비교한다.
		assertThat(PaymentIntegrationTestHelper.asLocalDate(afterExperienceStatus.get("paid_at")))
				.as("paid_at DB/응답 일치")
				.isEqualTo(Optional.ofNullable(after.getPaidAt()).map(value -> value.toLocalDate()).orElse(null));
		assertThat(PaymentIntegrationTestHelper.asLocalDate(afterExperienceStatus.get("sale_at")))
				.as("sale_at DB/응답 일치")
				.isEqualTo(Optional.ofNullable(after.getSaleAt()).map(value -> value.toLocalDate()).orElse(null));
		assertThat(PaymentIntegrationTestHelper.asLong(afterExperienceStatus.get("sale_amount")))
				.as("sale_amount DB/응답 일치")
				.isEqualTo(Optional.ofNullable(after.getSaleAmount()).orElse(0L));

		// 체험 판매 완료 분기에서는 체험 전용 예약문자(C2/W2) 트리거를 기대한다.
		List<String> afterC = smsUtil.getSmsReserveMessageMsgId("C2", experienceId);
		List<String> afterW = smsUtil.getSmsReserveMessageMsgId("W2", experienceId);
		List<Map<String, Object>> afterSmsRowsC =
				PaymentIntegrationTestHelper.getActiveSmsRows(jdbcTemplate, "C2", experienceId);
		List<Map<String, Object>> afterSmsRowsW =
				PaymentIntegrationTestHelper.getActiveSmsRows(jdbcTemplate, "W2", experienceId);
		assertThat(afterSmsRowsC).hasSize(afterC.size());
		assertThat(afterSmsRowsW).hasSize(afterW.size());
		// 연락처 없음 경고 후 진행 등으로 isSkipSend=true 인 경우 예약문자는 생성되지 않아야 한다.
		if (!isSkipSend && !isFirstPayment && hasAligo && hasHearingAid && cEnabled && hasCustomerPhone) {
			assertThat(PaymentIntegrationTestHelper.sizeOf(afterC))
					.as("체험 판매 완료 시 C2 예약문자 생성")
					.isGreaterThan(PaymentIntegrationTestHelper.sizeOf(beforeC));
			assertThat(afterSmsRowsC.size())
					.as("C2 예약문자 DB 증가")
					.isGreaterThan(beforeSmsRowsC.size());
		} else {
			assertThat(PaymentIntegrationTestHelper.sizeOf(afterC))
					.as("C2 예약문자 미생성")
					.isEqualTo(PaymentIntegrationTestHelper.sizeOf(beforeC));
			assertThat(afterSmsRowsC.size())
					.as("C2 예약문자 DB 미증가")
					.isEqualTo(beforeSmsRowsC.size());
		}
		if (!isSkipSend && !isFirstPayment && hasAligo && hasWarrantyTarget && wEnabled && hasCustomerPhone) {
			assertThat(PaymentIntegrationTestHelper.sizeOf(afterW))
					.as("체험 판매 완료 시 W2 예약문자 생성")
					.isGreaterThan(PaymentIntegrationTestHelper.sizeOf(beforeW));
			assertThat(afterSmsRowsW.size())
					.as("W2 예약문자 DB 증가")
					.isGreaterThan(beforeSmsRowsW.size());
		} else {
			assertThat(PaymentIntegrationTestHelper.sizeOf(afterW))
					.as("W2 예약문자 미생성")
					.isEqualTo(PaymentIntegrationTestHelper.sizeOf(beforeW));
			assertThat(afterSmsRowsW.size())
					.as("W2 예약문자 DB 미증가")
					.isEqualTo(beforeSmsRowsW.size());
		}

		// 참고: 재고/고객 상태 전이는 ExperienceService 내부 비즈니스 로직에 의해 함께 반영된다.
		List<ExperienceDetailItemData> afterItems = after.getItemDataList();
		assertThat(afterItems).isNotNull();

		// 마지막 결제 건 취소 시 체험 판매 예약문자(C2/W2)가 정리되는지 확인한다.
		PaymentItemData latestActivePayment = after.getPaymentItemInfo().stream()
				.filter(item -> !item.isPayStatus())
				.reduce((first, second) -> second)
				.orElse(null);

		if (latestActivePayment != null) {
			CancelExperiencePaymentReq cancelReq = CancelExperiencePaymentReq.builder()
					.experienceId(experienceId)
					.salesPurchaseHistoryId(latestActivePayment.getSalesPurchaseHistoryId())
					.paymentType("2")
					.requestPaymentReceiveData(null)
					.build();
			String cancelMessage = experienceService.cancelExperiencePayment(cancelReq);
			assertThat(cancelMessage).isEqualTo("결제 취소되었습니다.");
			Map<String, Object> canceledPaymentRow =
					PaymentIntegrationTestHelper.getSalesPurchaseHistoryById(
							jdbcTemplate,
							latestActivePayment.getSalesPurchaseHistoryId());
			assertThat((Boolean) canceledPaymentRow.get("is_deleted"))
					.as("결제 취소 시 결제 이력 deleted 반영")
					.isTrue();
			assertThat(canceledPaymentRow.get("cancelled_at"))
					.as("결제 취소 시 결제 이력 cancelled_at 반영")
					.isNotNull();

			List<String> afterCancelC = smsUtil.getSmsReserveMessageMsgId("C2", experienceId);
			List<String> afterCancelW = smsUtil.getSmsReserveMessageMsgId("W2", experienceId);
			List<Map<String, Object>> afterCancelSmsRowsC =
					PaymentIntegrationTestHelper.getActiveSmsRows(jdbcTemplate, "C2", experienceId);
			List<Map<String, Object>> afterCancelSmsRowsW =
					PaymentIntegrationTestHelper.getActiveSmsRows(jdbcTemplate, "W2", experienceId);
			assertThat(afterCancelSmsRowsC).hasSize(afterCancelC.size());
			assertThat(afterCancelSmsRowsW).hasSize(afterCancelW.size());

			assertThat(PaymentIntegrationTestHelper.sizeOf(afterCancelC))
					.as("결제 취소 시 C2 예약문자 정리")
					.isLessThanOrEqualTo(PaymentIntegrationTestHelper.sizeOf(afterC));
			assertThat(PaymentIntegrationTestHelper.sizeOf(afterCancelW))
					.as("결제 취소 시 W2 예약문자 정리")
					.isLessThanOrEqualTo(PaymentIntegrationTestHelper.sizeOf(afterW));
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
			return false;
		}
	}
}

