package com.hanahearing_mobile.point.integration;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.junit.jupiter.api.Assertions.assertThrows;

import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.exception.failure.FieldViolation;
import com.hanahearing_mobile.common.exception.failure.ViolationReason;
import com.hanahearing_mobile.point.domain.PointBalance;
import com.hanahearing_mobile.point.domain.PointHistory;
import com.hanahearing_mobile.point.event.PointEarnCommand;
import com.hanahearing_mobile.point.event.PointUseCommand;
import com.hanahearing_mobile.point.mapper.PointMapper;
import com.hanahearing_mobile.point.service.PointService;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

class PointServiceIntegrationTest extends AbstractPointTransactionalIntegrationTest {

	@Autowired
	private PointService pointService;

	@Autowired
	private PointMapper pointMapper;

	@Test
	void earn_firstTime_createsBalanceAndHistory() {
		pointService.earn(new PointEarnCommand(testAppCodeId, 500, "EMA_COMPLETE", "ema=1"));

		PointBalance balance = pointMapper.selectBalanceByAppCodeId(testAppCodeId);
		assertThat(balance.getBalance()).isEqualTo(500L);
		assertThat(historyCount(testAppCodeId)).isEqualTo(1);
		assertLatestHistory(testAppCodeId, 0, 500, 500, "EARN", "EMA_COMPLETE|ema=1");
	}

	@Test
	void earn_twice_accumulatesBalanceAndHistory() {
		pointService.earn(new PointEarnCommand(testAppCodeId, 500, "EMA_COMPLETE", "1"));
		pointService.earn(new PointEarnCommand(testAppCodeId, 300, "EMA_COMPLETE", "2"));

		assertThat(pointMapper.selectBalanceByAppCodeId(testAppCodeId).getBalance()).isEqualTo(800L);
		assertThat(historyCount(testAppCodeId)).isEqualTo(2);

		List<PointHistory> histories = fetchHistoriesOrdered(testAppCodeId);
		assertThat(histories.get(0).getBeforeBalance()).isZero();
		assertThat(histories.get(0).getAfterBalance()).isEqualTo(500L);
		assertThat(histories.get(1).getBeforeBalance()).isEqualTo(500L);
		assertThat(histories.get(1).getAfterBalance()).isEqualTo(800L);
	}

	@Test
	void use_success_deductsBalanceAndStoresHistory() {
		pointService.earn(new PointEarnCommand(testAppCodeId, 1000, "EMA_COMPLETE", "seed"));

		pointService.use(new PointUseCommand(testAppCodeId, 400, "GIFT_REDEEM", "gift", null));

		assertThat(pointMapper.selectBalanceByAppCodeId(testAppCodeId).getBalance()).isEqualTo(600L);
		assertLatestHistory(testAppCodeId, 1000, 600, -400, "EXCHANGE", "GIFT_REDEEM|gift");
	}

	@Test
	void use_withGiftCouponId_storesCouponInHistory() {
		Long giftCouponId = insertTestGiftCoupon(testAppCodeId);
		pointService.earn(new PointEarnCommand(testAppCodeId, 1000, "EMA_COMPLETE", "seed"));

		pointService.use(new PointUseCommand(testAppCodeId, 400, "GIFT_REDEEM", "gift", giftCouponId));

		assertThat(pointMapper.selectBalanceByAppCodeId(testAppCodeId).getBalance()).isEqualTo(600L);
		PointHistory last = jdbcTemplate.queryForObject(
				"""
				SELECT gift_coupon_id, changed_amount
				FROM mo_point_history
				WHERE app_code_id = ?
				ORDER BY point_history_id DESC
				LIMIT 1
				""",
				(rs, rowNum) -> PointHistory.builder()
						.giftCouponId(rs.getObject("gift_coupon_id", Long.class))
						.changedAmount(rs.getLong("changed_amount"))
						.build(),
				testAppCodeId);
		assertThat(last.getGiftCouponId()).isEqualTo(giftCouponId);
		assertThat(last.getChangedAmount()).isEqualTo(-400L);
	}

	@Test
	void use_insufficientBalance_rollsBackWithoutChanges() {
		pointMapper.insertBalance(
				PointBalance.builder().appCodeId(testAppCodeId).code(testAppCode).balance(100L).build());

		CommonException ex = assertThrows(
				CommonException.class,
				() -> pointService.use(new PointUseCommand(testAppCodeId, 200, "GIFT_REDEEM", "gift", null)));

		FieldViolation violation = (FieldViolation) ex.getResult();
		assertThat(violation.reason()).isEqualTo(ViolationReason.INSUFFICIENT_BALANCE);
		assertThat(pointMapper.selectBalanceByAppCodeId(testAppCodeId).getBalance()).isEqualTo(100L);
		assertThat(historyCount(testAppCodeId)).isZero();
	}

	@Test
	void earn_zeroAmount_throwsWithoutDbChanges() {
		assertThatThrownBy(() -> pointService.earn(new PointEarnCommand(testAppCodeId, 0, "P", "D")))
				.isInstanceOf(CommonException.class);

		assertThat(pointMapper.selectBalanceByAppCodeId(testAppCodeId)).isNull();
		assertThat(historyCount(testAppCodeId)).isZero();
	}
}
