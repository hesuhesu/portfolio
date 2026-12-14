package com.healingsam.angeljournal.owner.adminsettings.common;

import java.util.List;
import java.util.Map;

/**
 * 관리자 통계 기능 공통 상수 AdminRoomService, AdminMedicineService에서 공통으로 사용
 */
public final class AdminStatisticsConstants {

    private AdminStatisticsConstants() {
        throw new UnsupportedOperationException("Utility class");
    }

    // 대상 구분 매핑
    public static final Map<String, String> TARGET_NAME_MAP = Map.ofEntries(
        Map.entry("K", "유치원"),
        Map.entry("E", "초등학교"),
        Map.entry("M", "중학교"),
        Map.entry("H", "고등학교"),
        Map.entry("SPECIAL", "특수반"),
        Map.entry("TOCARE", "요양호"),
        Map.entry("W", "교직원"),
        Map.entry("C", "산업체")
    );

    // 성별 상수
    public static final String GENDER_MALE = "M";
    public static final String GENDER_FEMALE = "F";
    public static final String GENDER_TOTAL = "계";
    public static final String GENDER_UNKNOWN = "U";

    // 증상 코드 매핑 (증상별 집계용)
    public static final Map<String, String> SYMPTOM_NAME_MAP = Map.ofEntries(
        Map.entry("A", "외상"),
        Map.entry("B", "두통"),
        Map.entry("C", "호흡기"),
        Map.entry("D", "소화기"),
        Map.entry("E", "순환기계"),
        Map.entry("F", "정신건강"),
        Map.entry("G", "근골격계"),
        Map.entry("H", "피부과"),
        Map.entry("I", "비뇨생식"),
        Map.entry("J", "구강치아"),
        Map.entry("K", "이비인후"),
        Map.entry("L", "안과"),
        Map.entry("M", "감염병"),
        Map.entry("N", "기타"),
        Map.entry("O", "내분비"),
        Map.entry("P", "신경계")
    );

    // 증상 코드 순서 (정렬용)
    public static final List<String> SYMPTOM_CODE_ORDER = List.of("A", "B", "C", "D", "H", "L", "G",
        "K", "I", "J", "E", "P", "M", "O", "F", "N");
}
