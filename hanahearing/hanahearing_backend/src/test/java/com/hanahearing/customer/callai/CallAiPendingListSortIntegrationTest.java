package com.hanahearing.customer.callai;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingListItemResponse;
import com.hanahearing.customer.mapper.CallAiClassificationMapper;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.jdbc.Sql;
import org.springframework.transaction.annotation.Transactional;

/** pending 목록이 통화 시작 시각(call_started_at) 내림차순인지 검증한다. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("test")
@Transactional
@Sql(scripts = "/call-ai/pending-list-sort-fixture.sql", executionPhase = Sql.ExecutionPhase.BEFORE_TEST_METHOD)
@DisplayName("통화 AI pending 목록 정렬")
class CallAiPendingListSortIntegrationTest {

	private static final String DBID_OLDER = "sort-test-older";
	private static final String DBID_NEWER = "sort-test-newer";

	@Autowired
	private CallAiClassificationMapper mapper;

	@Test
	@DisplayName("selectPendingList — call_started_at DESC (updated_at 보다 통화 시각 우선)")
	void selectPendingList_ordersByCallStartedAtDesc() {
		List<PendingListItemResponse> list = mapper.selectPendingList(List.of(4));
		List<PendingListItemResponse> fixtureRows =
				list.stream().filter(row -> isSortFixtureDbid(row.getDbid())).toList();

		assertThat(fixtureRows).hasSize(2);
		assertThat(fixtureRows.get(0).getDbid()).isEqualTo(DBID_NEWER);
		assertThat(fixtureRows.get(1).getDbid()).isEqualTo(DBID_OLDER);
		assertThat(fixtureRows.get(0).getCallStartedAt()).isAfter(fixtureRows.get(1).getCallStartedAt());
		// updated_at 은 역순이어도 call_started_at 이 우선한다.
		assertThat(fixtureRows.get(0).getUpdatedAt()).isBefore(fixtureRows.get(1).getUpdatedAt());
	}

	private static boolean isSortFixtureDbid(String dbid) {
		return DBID_OLDER.equals(dbid) || DBID_NEWER.equals(dbid);
	}
}
