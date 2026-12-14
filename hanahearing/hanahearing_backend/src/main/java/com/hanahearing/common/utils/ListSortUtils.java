package com.hanahearing.common.utils;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * 페이지네이션 목록 정렬 — FE sortBy를 SQL ORDER BY로 변환.
 * 화이트리스트에 없는 키는 defaultOrderBy 사용 (SQL injection 방지).
 *
 * <p>문자열 컬럼은 {@link #text(String)} — 앞글자 문자권 그룹 후 ICU 한국어 정렬.
 * 일관 순서(오름차): 한글(가나다) → 영문(A-Z) → 숫자 → 기타. null/빈값/"null" sort 무시, NULLS LAST.
 */
public final class ListSortUtils {

	/** PostgreSQL ICU 한국어 사전순(앞글자 가나다) */
	private static final String KO_COLLATE = " COLLATE \"ko-KR-x-icu\"";

	/** 화이트리스트용 텍스트 컬럼 마커 — {@link #resolveOrderBy}에서 확장 */
	private static final String TEXT_MARK = "@@TEXT@@";

	/** 텍스트 정렬 뒤 추가 tie-break 컬럼 */
	private static final String TEXT_THEN = "@@THEN@@";

	private ListSortUtils() {
	}

	/**
	 * 문자열 컬럼 ORDER BY용 — 한글→영문→숫자 그룹 + 가나다 collation.
	 * 화이트리스트 value에만 사용. defaultOrderBy에는 {@link #textOrderBy} 사용.
	 */
	public static String text(String sqlExpr) {
		if (sqlExpr == null || sqlExpr.isBlank()) {
			return sqlExpr;
		}
		String trimmed = stripCollateSuffix(sqlExpr.trim());
		if (trimmed.startsWith(TEXT_MARK)) {
			return trimmed;
		}
		return TEXT_MARK + trimmed;
	}

	/**
	 * 텍스트 정렬 후 동일 그룹 내 보조 키 (예: center_name 다음 statement_month).
	 */
	public static String textThen(String sqlExpr, String... thenSqlExprs) {
		StringBuilder sb = new StringBuilder(text(sqlExpr));
		if (thenSqlExprs != null) {
			for (String thenExpr : thenSqlExprs) {
				if (thenExpr == null || thenExpr.isBlank()) {
					continue;
				}
				sb.append(TEXT_THEN).append(thenExpr.trim());
			}
		}
		return sb.toString();
	}

	/**
	 * defaultOrderBy 등 ORDER BY 절에 바로 넣을 텍스트 정렬 SQL.
	 *
	 * @param ascending true=ASC(한글→영문), false=DESC
	 */
	public static String textOrderBy(String sqlExpr, boolean ascending) {
		return buildScriptAwareTextOrderBy(sqlExpr, ascending ? "ASC" : "DESC");
	}

	/**
	 * @param sortBy FE camelCase 키
	 * @param sortDir asc|desc (그 외는 asc)
	 * @param whitelist sortBy → SQL 표현식 (테이블 alias 포함)
	 * @param defaultOrderBy 미지정·미허용 시 ORDER BY 절 본문
	 */
	public static String resolveOrderBy(
			String sortBy,
			String sortDir,
			Map<String, String> whitelist,
			String defaultOrderBy) {
		if (isBlankOrLiteralNull(sortBy) || whitelist == null || whitelist.isEmpty()) {
			return defaultOrderBy;
		}
		String key = sortBy.trim();
		String column = whitelist.get(key);
		if (column == null || column.isBlank()) {
			return defaultOrderBy;
		}
		String dir = "desc".equalsIgnoreCase(normalizeDirToken(sortDir)) ? "DESC" : "ASC";
		return expandColumnOrderBy(column, dir);
	}

	private static String expandColumnOrderBy(String column, String dir) {
		if (column.startsWith(TEXT_MARK)) {
			String payload = column.substring(TEXT_MARK.length());
			List<String> thens = new ArrayList<>();
			String textExpr = payload;
			int thenAt = payload.indexOf(TEXT_THEN);
			if (thenAt >= 0) {
				textExpr = payload.substring(0, thenAt);
				String thenPayload = payload.substring(thenAt + TEXT_THEN.length());
				for (String part : thenPayload.split(TEXT_THEN, -1)) {
					if (part != null && !part.isBlank()) {
						thens.add(part.trim());
					}
				}
			}
			StringBuilder sb = new StringBuilder(buildScriptAwareTextOrderBy(textExpr, dir));
			for (String thenExpr : thens) {
				sb.append(", ").append(thenExpr).append(' ').append(dir).append(" NULLS LAST");
			}
			return sb.toString();
		}
		// 구버전: 이미 COLLATE만 붙은 표현식
		if (column.toUpperCase(Locale.ROOT).contains("COLLATE")) {
			return buildScriptAwareTextOrderBy(stripCollateSuffix(column), dir);
		}
		return column + " " + dir + " NULLS LAST";
	}

	/**
	 * 앞글자 문자권 그룹(한글=1, 영문=2, 숫자=3, 기타=4) 후 ICU 가나다.
	 * ASC/DESC 모두 그룹·값에 동일 방향 적용, NULLS LAST.
	 */
	private static String buildScriptAwareTextOrderBy(String sqlExpr, String dir) {
		String expr = "(" + sqlExpr.trim() + ")";
		String trimmed = "NULLIF(BTRIM((" + expr + ")::text), '')";
		// 1 한글 가나다 → 2 영문 → 3 숫자 → 4 기타 (ASC 기준). DESC면 그룹도 역순.
		String group = "(CASE"
				+ " WHEN " + trimmed + " IS NULL THEN NULL"
				+ " WHEN " + trimmed + " ~ '^[가-힣ㄱ-ㅎㅏ-ㅣ]' THEN 1"
				+ " WHEN " + trimmed + " ~ '^[A-Za-zＡ-Ｚａ-ｚ]' THEN 2"
				+ " WHEN " + trimmed + " ~ '^[0-9０-９]' THEN 3"
				+ " ELSE 4 END)";
		String collated = trimmed + KO_COLLATE;
		return group + " " + dir + " NULLS LAST, " + collated + " " + dir + " NULLS LAST";
	}

	private static String stripCollateSuffix(String sqlExpr) {
		String upper = sqlExpr.toUpperCase(Locale.ROOT);
		int idx = upper.lastIndexOf(" COLLATE");
		if (idx > 0) {
			return sqlExpr.substring(0, idx).trim();
		}
		return sqlExpr;
	}

	public static boolean isAscending(String sortDir) {
		return !"desc".equalsIgnoreCase(normalizeDirToken(sortDir));
	}

	private static String normalizeDirToken(String sortDir) {
		if (isBlankOrLiteralNull(sortDir)) {
			return "";
		}
		return sortDir.trim();
	}

	/** null, blank, "null", "undefined" */
	private static boolean isBlankOrLiteralNull(String value) {
		if (value == null) {
			return true;
		}
		String t = value.trim();
		if (t.isEmpty()) {
			return true;
		}
		return "null".equalsIgnoreCase(t) || "undefined".equalsIgnoreCase(t);
	}

	/** 디버그·로그용 */
	public static String normalizeDir(String sortDir) {
		return isAscending(sortDir) ? "asc" : "desc";
	}

	public static String normalizeKey(String sortBy) {
		if (isBlankOrLiteralNull(sortBy)) {
			return "";
		}
		return sortBy.trim();
	}

	/** Locale 무시 단순 비교용 */
	public static String lower(String value) {
		return value == null ? "" : value.toLowerCase(Locale.ROOT);
	}
}
