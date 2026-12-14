package com.hanahearing_mobile.point.integration;

import org.junit.jupiter.api.AfterEach;
import org.springframework.transaction.annotation.Transactional;

/** 통합 테스트 후 DB 변경 자동 롤백 — mo_app_code·포인트 데이터 포함 */
@Transactional
public abstract class AbstractPointTransactionalIntegrationTest extends AbstractPointIntegrationTest {

	/** 롤백 실패·@Commit 실수 시 2차 정리 */
	@AfterEach
	void cleanupAfterTransactionalTest() {
		try {
			deleteTestAppCode();
		} catch (RuntimeException ignored) {
			// 롤백이 정상이면 이미 정리됨
		}
	}
}
