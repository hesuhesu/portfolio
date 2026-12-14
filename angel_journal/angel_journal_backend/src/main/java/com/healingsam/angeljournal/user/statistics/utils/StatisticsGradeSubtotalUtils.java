package com.healingsam.angeljournal.user.statistics.utils;

/**
 * 통계 모듈의 학년별 중계 행(Subtotal Row) 처리를 위한 공통 유틸리티
 *
 * GradeClassStatisticsService와 HospitalTransferStatisticsService에서
 * 중복되는 클래스 키 파싱 및 학년 변경 감지 로직을 통합
 *
 * @author Claude (Code Generation)
 * @since 2025-11-20
 */
public class StatisticsGradeSubtotalUtils {

    private StatisticsGradeSubtotalUtils() {
        // Static utility class, prevent instantiation
    }

    /**
     * 클래스 키에서 학년을 추출한다.
     *
     * 입력 형식:
     * - "1-1" → "1" (반 정보 제거)
     * - "2-3" → "2"
     * - "1" → "1" (이미 학년만 있는 경우)
     * - "-" → "" (엣지 케이스)
     * - "" → "" (엣지 케이스)
     * - null → "" (엣지 케이스)
     *
     * @param classKey 클래스 키 (형식: "학년" 또는 "학년-반")
     * @return 추출된 학년 문자열, 파싱 불가 시 빈 문자열
     */
    public static String extractGradeFromClassKey(String classKey) {
        if (classKey == null || classKey.isEmpty()) {
            return "";
        }

        if (classKey.contains("-")) {
            String[] parts = classKey.split("-");
            // split("-") 결과가 빈 배열이거나 첫 요소가 비어있는 경우 처리
            if (parts.length == 0 || parts[0].isEmpty()) {
                return "";
            }
            return parts[0];
        }

        return classKey;
    }

    /**
     * 학년이 변경되었는지 감지한다.
     *
     * 중계 행 삽입 로직에서 학년 경계를 감지할 때 사용된다.
     *
     * @param currentGrade 현재 학년 (null일 수 있음)
     * @param newGrade 새로운 학년
     * @return true if 학년이 변경되었으면 (currentGrade != null && !newGrade.equals(currentGrade))
     */
    public static boolean isGradeChanged(String currentGrade, String newGrade) {
        return currentGrade != null && !newGrade.equals(currentGrade);
    }
}
