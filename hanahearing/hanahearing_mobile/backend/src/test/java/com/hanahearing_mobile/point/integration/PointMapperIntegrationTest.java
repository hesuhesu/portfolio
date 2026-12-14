package com.hanahearing_mobile.point.integration;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing_mobile.point.domain.PointBalance;
import com.hanahearing_mobile.point.domain.PointHistory;
import com.hanahearing_mobile.point.mapper.PointMapper;
import java.time.LocalDateTime;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

class PointMapperIntegrationTest extends AbstractPointTransactionalIntegrationTest {

	@Autowired
	private PointMapper pointMapper;

	@Test
	void selectBalanceByAppCodeId_missing_returnsNull() {
		assertThat(pointMapper.selectBalanceByAppCodeId(-1L)).isNull();
	}

	@Test
	void insertBalance_andSelect_returnsRowWithGeneratedId() {
		PointBalance inserted =
				PointBalance.builder().appCodeId(testAppCodeId).code(testAppCode).balance(250L).build();
		assertThat(pointMapper.insertBalance(inserted)).isEqualTo(1);
		assertThat(inserted.getPointBalanceId()).isNotNull();

		PointBalance found = pointMapper.selectBalanceByAppCodeId(testAppCodeId);
		assertThat(found.getBalance()).isEqualTo(250L);
		assertThat(found.getAppCodeId()).isEqualTo(testAppCodeId);
	}

	@Test
	void selectBalanceForUpdate_andUpdate_inSameTransaction() {
		PointBalance inserted =
				PointBalance.builder().appCodeId(testAppCodeId).code(testAppCode).balance(100L).build();
		pointMapper.insertBalance(inserted);

		PointBalance locked = pointMapper.selectBalanceForUpdate(testAppCodeId);
		assertThat(locked.getBalance()).isEqualTo(100L);

		assertThat(pointMapper.updateBalance(testAppCodeId, 350L)).isEqualTo(1);

		PointBalance updated = pointMapper.selectBalanceByAppCodeId(testAppCodeId);
		assertThat(updated.getBalance()).isEqualTo(350L);
	}

	@Test
	void insertHistory_setsGeneratedIdAndDefaultCreatedAt() {
		PointHistory history = PointHistory.builder()
				.appCodeId(testAppCodeId)
				.beforeBalance(1000L)
				.afterBalance(600L)
				.changedAmount(-400L)
				.purpose("EXCHANGE")
				.detail("GIFT_REDEEM|giftId=1")
				.build();

		assertThat(pointMapper.insertHistory(history)).isEqualTo(1);
		assertThat(history.getPointHistoryId()).isNotNull();

		LocalDateTime createdAt = jdbcTemplate.queryForObject(
				"SELECT created_at FROM mo_point_history WHERE point_history_id = ?",
				LocalDateTime.class,
				history.getPointHistoryId());
		assertThat(createdAt).isNotNull();
	}
}
