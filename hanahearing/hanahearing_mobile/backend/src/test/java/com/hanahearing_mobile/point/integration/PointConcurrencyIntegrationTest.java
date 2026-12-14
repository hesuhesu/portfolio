package com.hanahearing_mobile.point.integration;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing_mobile.point.domain.PointBalance;
import com.hanahearing_mobile.point.event.PointEarnCommand;
import com.hanahearing_mobile.point.event.PointUseCommand;
import com.hanahearing_mobile.point.mapper.PointMapper;
import com.hanahearing_mobile.point.service.PointService;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

/** FOR UPDATE 동시 적립·차감 — 잔액·이력 건수·합계 검증 */
@Transactional(propagation = Propagation.NOT_SUPPORTED)
class PointConcurrencyIntegrationTest extends AbstractPointIntegrationTest {

	private static final int THREAD_COUNT = 5;
	private static final long AMOUNT_PER_THREAD = 100L;

	@Autowired
	private PointService pointService;

	@Autowired
	private PointMapper pointMapper;

	@AfterEach
	void cleanup() {
		deleteTestAppCode();
	}

	@Test
	void concurrentEarn_firstTime_createsBalanceWithoutDuplicateKey() throws Exception {
		runConcurrentEarn(false);

		long expected = THREAD_COUNT * AMOUNT_PER_THREAD;
		assertThat(pointService.getMyPoint(testAppCodeId).getBalance()).isEqualTo(expected);
		assertThat(historyCount(testAppCodeId)).isEqualTo(THREAD_COUNT);
		assertThat(sumChangedAmount(testAppCodeId)).isEqualTo(expected);
	}

	@Test
	void concurrentEarn_withExistingBalance_accumulatesCorrectly() throws Exception {
		runConcurrentEarn(true);

		long expected = THREAD_COUNT * AMOUNT_PER_THREAD;
		assertThat(pointService.getMyPoint(testAppCodeId).getBalance()).isEqualTo(expected);
		assertThat(historyCount(testAppCodeId)).isEqualTo(THREAD_COUNT);
		assertThat(sumChangedAmount(testAppCodeId)).isEqualTo(expected);
	}

	@Test
	void concurrentUse_doesNotOverDeduct() throws Exception {
		pointService.earn(new PointEarnCommand(testAppCodeId, 1000, "EMA_COMPLETE", "seed"));

		try (ExecutorService executor = Executors.newFixedThreadPool(THREAD_COUNT)) {
			List<Callable<Void>> tasks = new ArrayList<>();
			for (int i = 0; i < THREAD_COUNT; i++) {
				int seq = i;
				tasks.add(() -> {
					pointService.use(new PointUseCommand(
							testAppCodeId, AMOUNT_PER_THREAD, "GIFT_REDEEM", "thread=" + seq, null));
					return null;
				});
			}

			List<Future<Void>> futures = executor.invokeAll(tasks);
			for (Future<Void> future : futures) {
				future.get();
			}
		}

		long expectedBalance = 1000L - (THREAD_COUNT * AMOUNT_PER_THREAD);
		assertThat(pointService.getMyPoint(testAppCodeId).getBalance()).isEqualTo(expectedBalance);
		assertThat(historyCount(testAppCodeId)).isEqualTo(THREAD_COUNT + 1);
		assertThat(sumChangedAmount(testAppCodeId)).isEqualTo(1000L - expectedBalance);
	}

	private void runConcurrentEarn(boolean seedBalanceRow) throws Exception {
		if (seedBalanceRow) {
			pointMapper.insertBalance(
					PointBalance.builder().appCodeId(testAppCodeId).code(testAppCode).balance(0L).build());
		}

		try (ExecutorService executor = Executors.newFixedThreadPool(THREAD_COUNT)) {
			List<Callable<Void>> tasks = new ArrayList<>();
			for (int i = 0; i < THREAD_COUNT; i++) {
				int seq = i;
				tasks.add(() -> {
					pointService.earn(new PointEarnCommand(
							testAppCodeId, AMOUNT_PER_THREAD, "EMA_COMPLETE", "thread=" + seq));
					return null;
				});
			}

			List<Future<Void>> futures = executor.invokeAll(tasks);
			for (Future<Void> future : futures) {
				future.get();
			}
		}
	}
}
