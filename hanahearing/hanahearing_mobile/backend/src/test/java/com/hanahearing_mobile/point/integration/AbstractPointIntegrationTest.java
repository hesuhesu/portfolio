package com.hanahearing_mobile.point.integration;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

import com.hanahearing_mobile.point.domain.PointHistory;
import java.util.List;
import java.util.UUID;
import org.junit.jupiter.api.BeforeEach;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;

/** 포인트 통합 테스트 공통 — profile=local 개발 DB */
@SpringBootTest
@ActiveProfiles("local")
public abstract class AbstractPointIntegrationTest {

	@Autowired
	protected JdbcTemplate jdbcTemplate;

	protected Long testAppCodeId;
	protected String testAppCode;

	@BeforeEach
	void setUpTestAppCode() {
		Integer customerCount =
				jdbcTemplate.queryForObject("SELECT COUNT(*) FROM customer", Integer.class);
		assumeTrue(customerCount != null && customerCount > 0, "customer 시드 데이터가 필요합니다.");

		testAppCode = "PT_TEST_" + UUID.randomUUID();
		testAppCodeId = jdbcTemplate.queryForObject(
				"""
				INSERT INTO mo_app_code (customer_id, code, created_at, updated_at)
				VALUES (
				    (SELECT customer_id FROM customer LIMIT 1),
				    ?,
				    NOW(),
				    NOW()
				)
				RETURNING app_code_id
				""",
				Long.class,
				testAppCode);
	}

	protected int historyCount(Long appCodeId) {
		Integer count = jdbcTemplate.queryForObject(
				"SELECT COUNT(*) FROM mo_point_history WHERE app_code_id = ?", Integer.class, appCodeId);
		return count != null ? count : 0;
	}

	protected long sumChangedAmount(Long appCodeId) {
		Long sum = jdbcTemplate.queryForObject(
				"SELECT COALESCE(SUM(changed_amount), 0) FROM mo_point_history WHERE app_code_id = ?",
				Long.class,
				appCodeId);
		return sum != null ? sum : 0L;
	}

	protected void assertLatestHistory(
			Long appCodeId,
			long expectedBefore,
			long expectedAfter,
			long expectedChanged,
			String purpose,
			String detail) {
		PointHistory latest = jdbcTemplate.queryForObject(
				"""
				SELECT before_balance, after_balance, changed_amount, purpose, detail
				FROM mo_point_history
				WHERE app_code_id = ?
				ORDER BY point_history_id DESC
				LIMIT 1
				""",
				(rs, rowNum) -> PointHistory.builder()
						.beforeBalance(rs.getLong("before_balance"))
						.afterBalance(rs.getLong("after_balance"))
						.changedAmount(rs.getLong("changed_amount"))
						.purpose(rs.getString("purpose"))
						.detail(rs.getString("detail"))
						.build(),
				appCodeId);
		assertThat(latest.getBeforeBalance()).isEqualTo(expectedBefore);
		assertThat(latest.getAfterBalance()).isEqualTo(expectedAfter);
		assertThat(latest.getChangedAmount()).isEqualTo(expectedChanged);
		assertThat(latest.getPurpose()).isEqualTo(purpose);
		assertThat(latest.getDetail()).isEqualTo(detail);
	}

	protected List<PointHistory> fetchHistoriesOrdered(Long appCodeId) {
		return jdbcTemplate.query(
				"""
				SELECT before_balance, after_balance, changed_amount, purpose, detail
				FROM mo_point_history
				WHERE app_code_id = ?
				ORDER BY point_history_id ASC
				""",
				(rs, rowNum) -> PointHistory.builder()
						.beforeBalance(rs.getLong("before_balance"))
						.afterBalance(rs.getLong("after_balance"))
						.changedAmount(rs.getLong("changed_amount"))
						.purpose(rs.getString("purpose"))
						.detail(rs.getString("detail"))
						.build(),
				appCodeId);
	}

	/** mo_gift + mo_gift_coupon FK 경로 검증용 쿠폰 INSERT */
	protected Long insertTestGiftCoupon(Long appCodeId) {
		Integer giftCount = jdbcTemplate.queryForObject("SELECT COUNT(*) FROM mo_gift", Integer.class);
		assumeTrue(giftCount != null && giftCount > 0, "mo_gift 시드 데이터가 필요합니다.");

		Long giftId = jdbcTemplate.queryForObject("SELECT gift_id FROM mo_gift LIMIT 1", Long.class);
		String couponCode = "PT_COUPON_" + UUID.randomUUID();
		return jdbcTemplate.queryForObject(
				"""
				INSERT INTO mo_gift_coupon (app_code_id, gift_id, code, created_at)
				VALUES (?, ?, ?, NOW())
				RETURNING gift_coupon_id
				""",
				Long.class,
				appCodeId,
				giftId,
				couponCode);
	}

	protected void deletePointData(Long appCodeId) {
		jdbcTemplate.update("DELETE FROM mo_point_history WHERE app_code_id = ?", appCodeId);
		jdbcTemplate.update("DELETE FROM mo_point_balance WHERE app_code_id = ?", appCodeId);
	}

	protected void deleteTestAppCode() {
		if (testAppCodeId == null) {
			return;
		}
		Long appCodeId = testAppCodeId;
		try {
			deletePointData(appCodeId);
		} finally {
			jdbcTemplate.update("DELETE FROM mo_app_code WHERE app_code_id = ?", appCodeId);
		}
	}
}
