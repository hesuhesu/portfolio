package com.hanahearing.consultation.service;

import static com.hanahearing.consultation.service.ConsultationSlackFranchiseGuard.Outcome;
import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.User;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.function.IntFunction;
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

/**
 * Slack 직영 가맹 검증 스윕 JUnit.
 *
 * <p>콘솔 로그가 잘 안 보이면 {@link ConsultationSlackFranchiseGuardSweepRunner#main} 을 IDE에서 직접 실행.
 */
class ConsultationSlackFranchiseGuardSweepTest {

	private static final int SWEEP_MAX_INCLUSIVE = 10_000;
	private static final String LINE = "=".repeat(72);

	private static User hqUser() {
		return User.builder().userId(1).franchiseIds(List.of(9999)).build();
	}

	private static User directOnlyUser() {
		return User.builder().userId(2).franchiseIds(List.of(1, 2)).build();
	}

	private static User franchiseGUser() {
		return User.builder().userId(3).franchiseIds(List.of(3)).build();
	}

	private static Franchise franchise(int id, String code) {
		return Franchise.builder().franchiseId(id).franchiseCode(code).build();
	}

	private static IntFunction<Franchise> stubFranchiseLookup() {
		Map<Integer, Franchise> map = Map.of(
				1, franchise(1, "HH"),
				2, franchise(2, "H"),
				3, franchise(3, "G"),
				4, franchise(4, "hh"),
				5, franchise(5, ""));
		return map::get;
	}

	@Test
	@DisplayName("0~10000 스윕(스텁): 통과/실패 ID 목록 출력 + assert")
	void sweep0To10000_withStubFranchises() {
		IntFunction<Franchise> lookup = stubFranchiseLookup();
		User hq = hqUser();
		User direct = directOnlyUser();
		User gOnly = franchiseGUser();

		System.out.println(LINE);
		System.out.println(" JUnit 스윕 시작 (스텁, 0.." + SWEEP_MAX_INCLUSIVE + ")");
		System.out.println(LINE);

		Map<Outcome, List<Integer>> hqIds = sweepAndCollect(hq, lookup);
		printScenarioReport("본부 사용자 franchiseIds=[9999]", hq, lookup, hqIds,
				List.of(0, 1, 2, 3, 4, 5, 9999, 42));

		Map<Outcome, List<Integer>> directIds = sweepAndCollect(direct, lookup);
		printScenarioReport("직영만 franchiseIds=[1,2]", direct, lookup, directIds,
				List.of(0, 1, 2, 3, 9999));

		Map<Outcome, List<Integer>> gIds = sweepAndCollect(gOnly, lookup);
		printScenarioReport("G가맹만 franchiseIds=[3]", gOnly, lookup, gIds, List.of(1, 3));

		assertThat(hqIds.get(Outcome.PASS)).containsExactly(1, 2, 4);
		assertThat(hqIds.get(Outcome.INVALID_REQUEST)).containsExactly(0, 9999);
		assertThat(hqIds.get(Outcome.UNAUTHORIZED_ACCESS)).isEmpty();
		assertThat(hqIds.get(Outcome.NOT_DIRECT_OWNED)).hasSize(SWEEP_MAX_INCLUSIVE + 1 - 2 - 3);

		assertThat(ConsultationSlackFranchiseGuard.evaluate(1, gOnly, lookup.apply(1)))
				.isEqualTo(Outcome.UNAUTHORIZED_ACCESS);
		assertThat(ConsultationSlackFranchiseGuard.evaluate(3, direct, lookup.apply(3)))
				.isEqualTo(Outcome.UNAUTHORIZED_ACCESS);

		System.out.println(LINE);
		System.out.println(" JUnit 스윕 종료 — Assertions 통과");
		System.out.println(LINE);
	}

	@SpringBootTest
	@ActiveProfiles("local")
	@Disabled("로컬 DB — @Disabled 제거 후 실행")
	static class LocalDatabaseSweep {

		@Autowired
		FranchiseMapper franchiseMapper;

		@Test
		@DisplayName("0~10000 스윕(로컬 DB)")
		void sweep0To10000_againstLocalDatabase() {
			User hq = hqUser();
			IntFunction<Franchise> lookup = franchiseMapper::getFranchiseDetail;
			Map<Outcome, List<Integer>> ids = sweepAndCollect(hq, lookup);
			printScenarioReport("본부+로컬DB", hq, lookup, ids, List.of(0, 1, 9999));
		}
	}

	private static Map<Outcome, List<Integer>> sweepAndCollect(User user, IntFunction<Franchise> lookup) {
		Map<Outcome, List<Integer>> map = new EnumMap<>(Outcome.class);
		for (Outcome o : Outcome.values()) {
			map.put(o, new ArrayList<>());
		}
		for (int id = 0; id <= SWEEP_MAX_INCLUSIVE; id++) {
			Outcome outcome = ConsultationSlackFranchiseGuard.evaluate(id, user, lookup.apply(id));
			map.get(outcome).add(id);
		}
		return map;
	}

	private static void printScenarioReport(
			String title,
			User user,
			IntFunction<Franchise> lookup,
			Map<Outcome, List<Integer>> idsByOutcome,
			List<Integer> samples) {
		System.out.println();
		System.out.println("-".repeat(72));
		System.out.println(" " + title);
		System.out.println("-".repeat(72));
		for (Outcome outcome : Outcome.values()) {
			List<Integer> ids = idsByOutcome.get(outcome);
			System.out.printf("  [%s] %d건 → %s%n", outcomeLabel(outcome), ids.size(), formatIdList(ids, outcome));
		}
		System.out.println("  [표본]");
		for (int id : samples) {
			Franchise f = lookup.apply(id);
			String code = f == null ? "(없음)" : f.getFranchiseCode();
			Outcome o = ConsultationSlackFranchiseGuard.evaluate(id, user, f);
			System.out.printf("    id=%5d code=%-4s → %s%n", id, code, outcomeLabel(o));
		}
	}

	private static String outcomeLabel(Outcome outcome) {
		return switch (outcome) {
			case PASS -> "통과";
			case INVALID_REQUEST -> "실패·잘못된ID";
			case UNAUTHORIZED_ACCESS -> "실패·권한없음";
			case NOT_DIRECT_OWNED -> "실패·직영아님";
		};
	}

	private static String formatIdList(List<Integer> ids, Outcome outcome) {
		if (ids.isEmpty()) {
			return "[]";
		}
		if (outcome == Outcome.NOT_DIRECT_OWNED && ids.size() > 30) {
			return ids.subList(0, 10) + " ... 외 " + (ids.size() - 10) + "건";
		}
		return ids.toString();
	}
}
