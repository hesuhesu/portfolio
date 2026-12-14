package com.hanahearing.common.utils;


import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class DateUtils {

    /** yyyyMMdd (날짜만) */
    public static final DateTimeFormatter YYYYMMDD = DateTimeFormatter.ofPattern("yyyyMMdd");
    /** yyyyMMddHHmmss (날짜+시간, 팩스 sendDT 등) */
    public static final DateTimeFormatter YYYYMMDDHHMMSS = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");

    public static String getTodayAsYYYYMMDD() {
        return LocalDate.now().format(YYYYMMDD);
    }

    public static LocalDate getDateOfCurrentMonthOfDay(int day) {
        LocalDate today = LocalDate.now();
        return LocalDate.of(today.getYear(), today.getMonth(), day);
    }

    public static LocalDateTime getDateTimeOfCurrentMonthOfDay(int day) {
        LocalDate today = LocalDate.now();
        return LocalDateTime.of(today.getYear(), today.getMonth(), day, 0, 0, 0);
    }

    public static String getDateOfCurrentMonthOfDayAsString(int day) {
        LocalDate date = getDateOfCurrentMonthOfDay(day);
        return date.format(DateTimeFormatter.ofPattern("yyyy-MM-dd"));
    }

    public static String removeHyphensFromDate(String dateString) {
        if (dateString == null) {
            return "";
        }
        return dateString.replace("-", "");
    }

    /** null이면 빈 문자열, 엑셀·표시용 LocalDate 포맷 */
    public static String formatLocalDateOrEmpty(LocalDate date, DateTimeFormatter formatter) {
        return date != null ? date.format(formatter) : "";
    }
}
