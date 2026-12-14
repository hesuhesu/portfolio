package com.hanahearing.consultation.service;

import com.hanahearing.consultation.service.ConsultationSlackFranchiseGuard.Outcome;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.User;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.function.IntFunction;

/**
 * IDE에서 Run Java Application 으로 실행 — JUnit/Maven 없이 0~10000 스윕 결과 출력.
 *
 * <p>실행: 이 파일 main() 우클릭 → Run
 */
public final class ConsultationSlackFranchiseGuardSweepRunner {

	private static final int SWEEP_MAX_INCLUSIVE = 10_000;
	private static final String LINE = "=".repeat(72);

	private ConsultationSlackFranchiseGuardSweepRunner() {
	}

	public static void main(String[] args) {
		System.out.println(LINE);
		System.out.println(" Slack 직영 가맹 검증 스윕 (스텁 DB, franchiseId 0 ~ " + SWEEP_MAX_INCLUSIVE + ")");
		System.out.println(LINE);

		IntFunction<Franchise> lookup = stubFranchiseLookup();
		runScenario("본부 사용자", User.builder().userId(1).franchiseIds(List.of(9999)).build(), lookup);
		runScenario("직영만(1,2)", User.builder().userId(2).franchiseIds(List.of(1, 2)).build(), lookup);
		runScenario("G가맹만(3)", User.builder().userId(3).franchiseIds(List.of(3)).build(), lookup);

		System.out.println(LINE);
		System.out.println(" 스텁 DB 등록 가맹: id=1(HH), 2(H), 3(G), 4(hh), 5(빈코드) / 그 외=null");
		System.out.println(LINE);
		System.out.println(" 완료. 위 표에서 [통과] 행의 franchiseId만 Slack API 호출 가능.");
	}

	private static void runScenario(String title, User user, IntFunction<Franchise> lookup) {
		Map<Outcome, List<Integer>> idsByOutcome = sweep(user, lookup);
		int total = SWEEP_MAX_INCLUSIVE + 1;

		System.out.println();
		System.out.println("-".repeat(72));
		System.out.println(" 시나리오: " + title);
		System.out.println(" user.franchiseIds = " + user.getFranchiseIds());
		System.out.println("-".repeat(72));
		System.out.printf("  전체 검사 건수: %d%n%n", total);

		for (Outcome outcome : Outcome.values()) {
			List<Integer> ids = idsByOutcome.get(outcome);
			String label = outcomeLabel(outcome);
			System.out.printf("  [%s] %d건%n", label, ids.size());
			printIdList("    → franchiseId 목록: ", ids, outcome);
		}

		System.out.println();
		System.out.println("  [표본] franchiseId | DB코드 | 판정");
		for (int sampleId : sampleIdsFor(title)) {
			Franchise f = lookup.apply(sampleId);
			String code = f == null ? "(없음)" : "\"" + f.getFranchiseCode() + "\"";
			Outcome o = ConsultationSlackFranchiseGuard.evaluate(sampleId, user, f);
			System.out.printf("         %5d | %6s | %s%n", sampleId, code, outcomeLabel(o));
		}
	}

	private static List<Integer> sampleIdsFor(String title) {
		if (title.contains("본부")) {
			return List.of(0, 1, 2, 3, 4, 5, 42, 9999, 10000);
		}
		if (title.contains("직영만")) {
			return List.of(0, 1, 2, 3, 9999);
		}
		return List.of(1, 3);
	}

	private static String outcomeLabel(Outcome outcome) {
		return switch (outcome) {
			case PASS -> "통과 · Slack 전송 가능";
			case INVALID_REQUEST -> "실패 · 잘못된 franchiseId (null/0/9999)";
			case UNAUTHORIZED_ACCESS -> "실패 · 담당 가맹 아님";
			case NOT_DIRECT_OWNED -> "실패 · 직영(H/HH) 아님 또는 DB 없음";
		};
	}

	private static void printIdList(String prefix, List<Integer> ids, Outcome outcome) {
		if (ids.isEmpty()) {
			System.out.println(prefix + "(없음)");
			return;
		}
		if (outcome == Outcome.NOT_DIRECT_OWNED && ids.size() > 40) {
			System.out.println(prefix + "처음 15개 " + ids.subList(0, 15) + " ... (총 " + ids.size() + "건, 생략)");
			return;
		}
		System.out.println(prefix + ids);
	}

	private static Map<Outcome, List<Integer>> sweep(User user, IntFunction<Franchise> lookup) {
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

	private static IntFunction<Franchise> stubFranchiseLookup() {
		Map<Integer, Franchise> map = Map.of(
				1, franchise(1, "HH"),
				2, franchise(2, "H"),
				3, franchise(3, "G"),
				4, franchise(4, "hh"),
				5, franchise(5, ""));
		return map::get;
	}

	private static Franchise franchise(int id, String code) {
		return Franchise.builder().franchiseId(id).franchiseCode(code).build();
	}
}
