package com.healingsam.angeljournal.common.utils;


import com.healingsam.angeljournal.user.exception.CommonException;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.stream.IntStream;
import org.springframework.http.HttpStatus;

public class DateUtils {

    private static final DateTimeFormatter FORMATTER =
        DateTimeFormatter.ofPattern("yyyy-MM-dd");


    public static String getTodayAsYYYYMMDD() {
        LocalDate today = LocalDate.now();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMdd");
        return today.format(formatter);
    }

    public static String getTodayAsYYYYMMDD2() {
        LocalDate today = LocalDate.now();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        return today.format(formatter);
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
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        return date.format(formatter);
    }

    public static String removeHyphensFromDate(String dateString) {
        if (dateString == null) {
            return "";
        }
        return dateString.replace("-", "");
    }

    public static String toHHmm(LocalDateTime dt) {
        if (dt == null) {
            return null;
        }
        return dt.format(DateTimeFormatter.ofPattern("HH:mm"));
    }

    /**
     * 시작일과 종료일을 포함하여 yyyy-MM-dd 형식으로 날짜 목록 생성
     *
     * @param startDateStr 시작일 (yyyy-MM-dd)
     * @param endDateStr   종료일 (yyyy-MM-dd)
     * @return 날짜 문자열 리스트
     */
    public static List<String> getDateRangeInclusive(String startDateStr, String endDateStr) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        LocalDate startDate = LocalDate.parse(startDateStr, formatter);
        LocalDate endDate = LocalDate.parse(endDateStr, formatter);

        List<String> result = new ArrayList<>();
        for (LocalDate date = startDate; !date.isAfter(endDate); date = date.plusDays(1)) {
            result.add(date.format(formatter));
        }
        return result;
    }

    /**
     * 년월 범위 생성 (YYYYMM 형식 → YYYY-MM 형식 리스트)
     *
     * @param startYearMonth 시작 년월 (YYYYMM, 예: "202501")
     * @param endYearMonth   종료 년월 (YYYYMM, 예: "202512")
     * @return 년월 문자열 리스트 (YYYY-MM 형식, 예: ["2025-01", "2025-02", ..., "2025-12"])
     */
    public static List<String> getYearMonthRangeInclusive(String startYearMonth,
        String endYearMonth) {
        // YYYYMM → YYYY-MM 변환
        String startYearMonthFormatted =
            startYearMonth.substring(0, 4) + "-" + startYearMonth.substring(4, 6);
        String endYearMonthFormatted =
            endYearMonth.substring(0, 4) + "-" + endYearMonth.substring(4, 6);

        YearMonth startYM = YearMonth.parse(startYearMonthFormatted,
            DateTimeFormatter.ofPattern("yyyy-MM"));
        YearMonth endYM = YearMonth.parse(endYearMonthFormatted,
            DateTimeFormatter.ofPattern("yyyy-MM"));

        List<String> result = new ArrayList<>();
        for (YearMonth ym = startYM; !ym.isAfter(endYM); ym = ym.plusMonths(1)) {
            result.add(ym.format(DateTimeFormatter.ofPattern("yyyy-MM")));
        }
        return result;
    }

    // yyyy-MM-dd -> 요일 포함 한국날짜로 변환
    public static String formatKoreanDate(String dateStr) {
        // 문자열 → LocalDate 파싱
        LocalDate date = LocalDate.parse(dateStr, DateTimeFormatter.ofPattern("yyyy-MM-dd"));

        // 요일 한글로 매핑
        String[] days = {"일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"};
        String dayOfWeekKorean = days[date.getDayOfWeek().getValue() % 7]; // 일요일이 7이라 %7

        return String.format("%d년 %d월 %d일 %s", date.getYear(), date.getMonthValue(),
            date.getDayOfMonth(), dayOfWeekKorean);
    }

    // yyyy-MM-dd -> 요일 제외 한국날짜로 변환
    public static String toKoreanDateText(String date) {
        if (date == null || date.isBlank()) {
            return "";
        }

        LocalDate localDate = LocalDate.parse(date); // ISO-8601 yyyy-MM-dd 자동 인식
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy년 MM월 dd일")
            .withLocale(Locale.KOREA);

        return localDate.format(formatter);
    }

    // yyyy-MM-ddd -> yy.mm.dd
    public static String convertSummaryDate(String date) {
        if (date == null || !date.matches("^\\d{4}-\\d{2}-\\d{2}$")) {
            return date; // 형식 맞지 않으면 그대로 반환
        }

        return date.substring(2, 4) + "."    // yy
            + date.substring(5, 7) + "."    // MM
            + date.substring(8, 10);        // dd
    }

    // yyyy. mm. dd -> yyyy-MM-dd
    public static String convertCommaDate(String date) {

        boolean isValidFormat = date.trim().matches("^\\d{4}\\.\\s?\\d{1,2}\\.\\s?\\d{1,2}$");

        if (!isValidFormat) {
            throw new CommonException("날짜 형식이 잘못되었습니다.", HttpStatus.BAD_REQUEST);
        }

        // 숫자만 추출
        String[] parts = date.trim().replaceAll("[^0-9.]", "").split("\\.");

        String year = parts[0];
        String month = parts[1];
        String day = parts[2];

        return String.format("%s-%s-%s", year, month, day);
    }

    // yyyy-MM-dd 날짜가 유효한지 체크
    public static boolean isValidDate(String date) {
        try {
            LocalDate.parse(date, DateTimeFormatter.ISO_LOCAL_DATE);
            return true;
        } catch (DateTimeParseException e) {
            return false;
        }
    }

    /**
     * yyyy-MM-dd 형식 날짜 문자열을 받아 회계연도 시작일(3월 1일)을 yyyy-MM-dd 문자열로 반환
     */
    public static String getFiscalYearStartDate(String dateStr) {
        LocalDate date = LocalDate.parse(dateStr, FORMATTER);

        int year = date.getYear();
        LocalDate marchFirst = LocalDate.of(year, 3, 1);

        // 3월 1일 이전이면 전년도 3월 1일
        if (date.isBefore(marchFirst)) {
            return LocalDate.of(year - 1, 3, 1).format(FORMATTER);
        }

        // 3월 1일 이후(포함)
        return marchFirst.format(FORMATTER);
    }

    public static String getMonth(String yyyyMMdd) {
        if (yyyyMMdd == null || yyyyMMdd.length() < 7) {
            throw new CommonException("날짜 계산 중 오류가 발생하였습니다.", HttpStatus.INTERNAL_SERVER_ERROR);
        }

        String month = yyyyMMdd.substring(5, 7);
        return month.startsWith("0") ? month.substring(1) : month;
    }

    public static String getYearAndMonth(String yyyyMMdd) {
        if (yyyyMMdd == null || yyyyMMdd.length() < 7) {
            throw new CommonException("날짜 계산 중 오류가 발생하였습니다.", HttpStatus.INTERNAL_SERVER_ERROR);
        }

        return yyyyMMdd.substring(0, 7);
    }

    public static String getFirstDayOfMonth(String date) {
        LocalDate localDate = LocalDate.parse(date);
        return localDate.withDayOfMonth(1).toString();
    }

    public static String yyyyMMddToDash(String yyyyMMdd) {
        if (yyyyMMdd == null || yyyyMMdd.length() != 8) {
            return yyyyMMdd;
        }
        return yyyyMMdd.substring(0, 4) + "-"
            + yyyyMMdd.substring(4, 6) + "-"
            + yyyyMMdd.substring(6, 8);
    }

    /**
     * yyyyMM → 해당 월의 첫날 (yyyy-MM-dd)
     */
    public static String getFirstDateOfYYYYMM(String yyyyMM) {
        YearMonth ym = YearMonth.parse(yyyyMM, DateTimeFormatter.ofPattern("yyyyMM"));
        LocalDate firstDay = ym.atDay(1);
        return firstDay.format(FORMATTER);
    }

    /**
     * yyyyMM → 해당 월의 마지막날 (yyyy-MM-dd)
     */
    public static String getLastDateOfYYYYMM(String yyyyMM) {
        YearMonth ym = YearMonth.parse(yyyyMM, DateTimeFormatter.ofPattern("yyyyMM"));
        LocalDate lastDay = ym.atEndOfMonth();
        return lastDay.format(FORMATTER);
    }

    private static final DateTimeFormatter KOREAN_DATETIME_FORMATTER =
        DateTimeFormatter.ofPattern("yyyy년 M월 d일 a h시 mm분", Locale.KOREAN);

    public static String toKoreanDateTime(LocalDateTime dateTime) {
        if (dateTime == null) {
            return "";
        }
        return dateTime.format(KOREAN_DATETIME_FORMATTER);
    }

    /**
     * yyyyMMdd 두 날짜 사이에 포함되는 회계연도 목록 반환 (회계연도 시작: 3월 1일)
     */
    public static List<String> getFiscalYearStringsBetween(String startYmd, String endYmd) {
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyyMMdd");

        LocalDate start = LocalDate.parse(startYmd, fmt);
        LocalDate end = LocalDate.parse(endYmd, fmt);

        if (start.isAfter(end)) {
            throw new IllegalArgumentException("startYmd must be <= endYmd");
        }

        int startFiscalYear =
            start.getMonthValue() >= 3 ? start.getYear() : start.getYear() - 1;
        int endFiscalYear =
            end.getMonthValue() >= 3 ? end.getYear() : end.getYear() - 1;

        return IntStream.rangeClosed(startFiscalYear, endFiscalYear)
            .mapToObj(String::valueOf)
            .toList();
    }

    public static String removeSeconds(String time) {
        if (time == null || time.isBlank()) {
            return time;
        }

        int first = time.indexOf(':');
        if (first < 0) {
            return time;
        }

        int second = time.indexOf(':', first + 1);
        if (second < 0) {
            return time;
        }

        return time.substring(0, second);
    }

    public static List<String> getYearMonthRange(String fromYm, String toYm) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMM");

        LocalDate start = LocalDate.parse(fromYm + "01", DateTimeFormatter.ofPattern("yyyyMMdd"));
        LocalDate end = LocalDate.parse(toYm + "01", DateTimeFormatter.ofPattern("yyyyMMdd"));

        List<String> result = new ArrayList<>();

        while (!start.isAfter(end)) {
            result.add(start.format(formatter));
            start = start.plusMonths(1);
        }

        return result;
    }

    /**
     * targetDate가 startDate ~ endDate 에 속하는지 판별
     *
     * @param targetDate 대상 날짜
     * @param startDate  시작 날짜
     * @param endDate    끝 날짜
     * @return
     */
    public static boolean isBetweenDate(
        String targetDate,
        String startDate,
        String endDate
    ) {
        if (targetDate == null || startDate == null || endDate == null) {
            return false;
        }

        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

        LocalDate target = LocalDate.parse(targetDate, formatter);
        LocalDate start = LocalDate.parse(startDate, formatter);
        LocalDate end = LocalDate.parse(endDate, formatter);

        return !target.isBefore(start) && !target.isAfter(end);
    }

    public static String getFiscalYearStart(String date) {
        LocalDate localDate = LocalDate.parse(date);

        int year = localDate.getMonthValue() >= 3
            ? localDate.getYear()
            : localDate.getYear() - 1;

        return LocalDate.of(year, 3, 1).toString();
    }

    public static String getCurrentFiscalYear() {
        LocalDate now = LocalDate.now();

        if (now.getMonthValue() < 3) {
            return String.valueOf(now.getYear() - 1);
        }

        return String.valueOf(now.getYear());
    }
}
