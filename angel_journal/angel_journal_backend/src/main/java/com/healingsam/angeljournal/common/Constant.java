package com.healingsam.angeljournal.common;


import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import java.util.List;
import java.util.Map;

public class Constant {

    // commcode 증상계통(SC) 의 code, code_value를 모아놓은 Map
    // code_value 값을 직접 바꿔도 되나, 혹시 모를 버그를 방지해, 서비스에서 실제로 사용될 code_value 값으로 치환
    public static final Map<String, String> SC_USED =
        Map.ofEntries(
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

//        외상
//            두통
//        호흡기
//            소화기
//        피부과
//            안과
//        근골격계
//            이비인후
//        비뇨생식
//            구강치아
//        순환기계
//            신경계
//        감염병
//            내분비
//        정신건강
//            기타

    public static final List<String> SC_CODE_ORDER =
        List.of("A", "B", "C", "D", "H", "L", "G", "K", "I", "J", "E", "P", "M", "O", "F", "N");

    public static final List<String> SCHOOL_SUB_ORDER =
        List.of(SchoolSubType.K.name(), SchoolSubType.E.name(), SchoolSubType.M.name(),
            SchoolSubType.H.name(), SchoolSubType.S.name(), SchoolSubType.C.name());
}
