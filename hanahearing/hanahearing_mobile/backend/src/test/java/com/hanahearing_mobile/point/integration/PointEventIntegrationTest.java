package com.hanahearing_mobile.point.integration;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing_mobile.point.event.PointEarnCommand;
import com.hanahearing_mobile.point.event.PointUseCommand;
import com.hanahearing_mobile.point.mapper.PointMapper;
import com.hanahearing_mobile.point.service.PointService;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionTemplate;

/** BEFORE_COMMIT 이벤트 — 발행 트랜잭션과 포인트 반영이 함께 커밋/롤백됨 */
@Transactional(propagation = Propagation.NOT_SUPPORTED)
class PointEventIntegrationTest extends AbstractPointIntegrationTest {

	@Autowired
	private ApplicationEventPublisher eventPublisher;

	@Autowired
	private TransactionTemplate transactionTemplate;

	@Autowired
	private PointService pointService;

	@Autowired
	private PointMapper pointMapper;

	@AfterEach
	void cleanup() {
		deleteTestAppCode();
	}

	@Test
	void publishEarn_afterCommit_updatesBalance() {
		transactionTemplate.executeWithoutResult(status -> eventPublisher.publishEvent(
				new PointEarnCommand(testAppCodeId, 300, "EMA_COMPLETE", "after-commit")));

		assertThat(pointService.getMyPoint(testAppCodeId).getBalance()).isEqualTo(300L);
		assertThat(historyCount(testAppCodeId)).isEqualTo(1);
		assertLatestHistory(testAppCodeId, 0, 300, 300, "EARN", "EMA_COMPLETE|after-commit");
	}

	@Test
	void publishEarn_onRollback_doesNotProcess() {
		transactionTemplate.execute(status -> {
			eventPublisher.publishEvent(
					new PointEarnCommand(testAppCodeId, 300, "EMA_COMPLETE", "rollback"));
			status.setRollbackOnly();
			return null;
		});

		assertThat(pointMapper.selectBalanceByAppCodeId(testAppCodeId)).isNull();
		assertThat(historyCount(testAppCodeId)).isZero();
	}

	@Test
	void publishUse_afterCommit_deductsBalance() {
		// seed는 이벤트가 아닌 직접 earn — 차감만 AFTER_COMMIT 검증
		pointService.earn(new PointEarnCommand(testAppCodeId, 500, "EMA_COMPLETE", "seed"));

		transactionTemplate.executeWithoutResult(status -> eventPublisher.publishEvent(
				new PointUseCommand(testAppCodeId, 200, "GIFT_REDEEM", "gift", null)));

		assertThat(pointService.getMyPoint(testAppCodeId).getBalance()).isEqualTo(300L);
		assertThat(historyCount(testAppCodeId)).isEqualTo(2);
		assertLatestHistory(testAppCodeId, 500, 300, -200, "EXCHANGE", "GIFT_REDEEM|gift");
	}

	@Test
	void publishUse_onRollback_doesNotProcess() {
		pointService.earn(new PointEarnCommand(testAppCodeId, 500, "EMA_COMPLETE", "seed"));

		transactionTemplate.execute(status -> {
			eventPublisher.publishEvent(
					new PointUseCommand(testAppCodeId, 200, "GIFT_REDEEM", "gift", null));
			status.setRollbackOnly();
			return null;
		});

		assertThat(pointService.getMyPoint(testAppCodeId).getBalance()).isEqualTo(500L);
		assertThat(historyCount(testAppCodeId)).isEqualTo(1);
	}
}
