package com.healingsam.angeljournal.common.utils;

public class TimeUtils {

    /**
     * HH:MM:SS 형식의 시간을 받아 AM/PM 문자열을 반환합니다
     *
     * @param time 시간
     * @return AM or PM
     */
    public static String getAmPm(String time) {
        if (time == null || !time.matches("^([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d$")) {
            throw new IllegalArgumentException("Invalid time format (must be HH:mm:ss)");
        }

        String[] parts = time.split(":");
        int hour = Integer.parseInt(parts[0]);

        return hour < 12 ? "AM" : "PM";
    }

    /**
     * HH:MM:SS 형식의 시간을 받아 "AM 1시 30분' 형태의 문자열을 반환합니다.
     *
     * @param time 시간
     * @return 결과 문자열
     */
    public static String toKoreanAmPm(String time) {
        if (time == null || !time.matches("^([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d$")) {
            throw new IllegalArgumentException("Invalid time format (must be HH:mm:ss)");
        }

        String[] parts = time.split(":");
        int hour24 = Integer.parseInt(parts[0]);
        int minute = Integer.parseInt(parts[1]);

        String ampm = (hour24 < 12) ? "AM" : "PM";
        int hour12 = hour24 % 12;
        if (hour12 == 0) {
            hour12 = 12;
        }

        return String.format("%s %d시 %d분", ampm, hour12, minute);
    }
}
