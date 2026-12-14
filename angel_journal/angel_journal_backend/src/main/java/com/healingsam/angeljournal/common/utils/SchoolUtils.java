package com.healingsam.angeljournal.common.utils;


import com.healingsam.angeljournal.user.school.enums.SchoolSubType;

public class SchoolUtils {

    public static String convertSubToString(String schoolSub) {
        if (schoolSub == null || schoolSub.isEmpty()) {
            return "";
        }

        return switch (schoolSub.trim()) {
            case "K", "E", "M", "H", "C", "S", "I" ->
                SchoolSubType.valueOf(schoolSub.trim()).getDescription();
            default -> "";
        };
    }
}
