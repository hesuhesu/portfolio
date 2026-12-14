package com.hanahearing.sale.service;

import com.hanahearing.van.dto.model.PaymentItemData;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

/**
 * 일반 판매 보증 기준이 되는 완납 결제 행을 고른다.
 * 고객앱 SQL(MyHearingMapper.selectHearingAidDevicesByCustomerId)과 같은 정의다.
 * 결제 목록은 getSalePayItemBySaleId(type = 2) 결과이고,
 * 완납 합계(getSalePaySumBySaleId)와 같이 취소(is_deleted) 행은 빼 누적한다.
 */
public final class SaleFullPaymentResolver {

	private static final DateTimeFormatter PAY_AT_FORMAT =
			DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

	private SaleFullPaymentResolver() {
	}

	/**
	 * 취소되지 않은 결제를 발생 시각(occurred_at, payDate) 순으로 쌓아
	 * 누적액이 품목 판매가 합 이상이 되는 첫 행을 반환한다.
	 * 정렬에 수정 일시를 쓰지 않는다. 앞선 분할 행의 일시만 고쳐도 완납 행이 바뀌지 않게 하기 위함이다.
	 * 같은 발생 시각이면 결제 이력 ID가 작은 쪽을 먼저 쌓는다.
	 */
	public static Optional<PaymentItemData> findCompletingPayment(
			List<PaymentItemData> payments, long saleItemTotal) {
		if (payments == null || payments.isEmpty()) {
			return Optional.empty();
		}

		List<PaymentItemData> activePayments = payments.stream()
				.filter(Objects::nonNull)
				.filter(payment -> !payment.isPayStatus())
				.sorted(Comparator
						.comparing(PaymentItemData::getPayDate,
								Comparator.nullsLast(Comparator.naturalOrder()))
						.thenComparing(PaymentItemData::getSalesPurchaseHistoryId,
								Comparator.nullsLast(Comparator.naturalOrder())))
				.toList();

		long runningPaid = 0L;
		for (PaymentItemData payment : activePayments) {
			long payAmount = payment.getPayAmount() != null ? payment.getPayAmount() : 0L;
			runningPaid += payAmount;
			if (runningPaid >= saleItemTotal) {
				return Optional.of(payment);
			}
		}
		return Optional.empty();
	}

	/**
	 * 보증에 쓰는 일시. 수정 일시가 있으면 수정 일시, 없으면 결제 발생 일시.
	 */
	public static LocalDateTime effectivePayAt(PaymentItemData payment) {
		if (payment == null) {
			return null;
		}
		if (payment.getModifiedPayDate() != null) {
			return payment.getModifiedPayDate();
		}
		return payment.getPayDate();
	}

	/**
	 * 보증 문자 예약이 파싱하는 yyyy-MM-dd HH:mm:ss 문자열.
	 */
	public static String formatEffectivePayAt(PaymentItemData payment) {
		LocalDateTime payAt = effectivePayAt(payment);
		if (payAt == null) {
			return null;
		}
		return payAt.format(PAY_AT_FORMAT);
	}

	/**
	 * 품목 판매가 문자열을 원 단위 정수로 읽는다. 비어 있거나 숫자가 아니면 0.
	 */
	public static long parseWonAmount(String raw) {
		if (raw == null || raw.isBlank()) {
			return 0L;
		}
		try {
			return new BigDecimal(raw.trim()).longValue();
		} catch (NumberFormatException exception) {
			return 0L;
		}
	}
}
