package com.healingsam.angeljournal.common.utils;

import java.util.regex.Pattern;

/**
 * 자주 쓰이는 정규식을 모아둔 유틸리티 클래스
 */
public class RegexPatterns {

    /**
     * 이메일 (일반적인 서비스용)
     */
    public static final String EMAIL_SIMPLE =
        "^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$";
    public static final Pattern EMAIL_SIMPLE_PATTERN = Pattern.compile(EMAIL_SIMPLE);

    /**
     * 휴대폰 번호 (010-1234-5678, 하이픈 선택적)
     */
    public static final String PHONE =
        "^(01[016789])-?\\d{3,4}-?\\d{4}$";
    public static final Pattern PHONE_PATTERN = Pattern.compile(PHONE);

    /**
     * 비밀번호 (8~20자, 영문+숫자+특수문자 최소 1개 포함)
     */
    public static final String PASSWORD_STRONG =
        "^(?=.*[A-Za-z])(?=.*\\d)(?=.*[!@#$%^&*()_+=-]).{8,20}$";
    public static final Pattern PASSWORD_STRONG_PATTERN = Pattern.compile(PASSWORD_STRONG);

    /**
     * 숫자만
     */
    public static final String NUMERIC = "^[0-9]+$";
    public static final Pattern NUMERIC_PATTERN = Pattern.compile(NUMERIC);

    /**
     * 영문자만
     */
    public static final String ALPHABET = "^[A-Za-z]+$";
    public static final Pattern ALPHABET_PATTERN = Pattern.compile(ALPHABET);

    /**
     * 한글만
     */
    public static final String KOREAN = "^[가-힣]+$";
    public static final Pattern KOREAN_PATTERN = Pattern.compile(KOREAN);

    /**
     * URL
     */
    public static final String URL =
        "^(https?://)?([\\w.-]+)\\.([a-z]{2,6})([/\\w .-]*)*/?$";
    public static final Pattern URL_PATTERN = Pattern.compile(URL);

    /**
     * 주민등록번호 (간단 검증, 6자리-7자리)
     */
    public static final String RRN =
        "^\\d{6}-?[1-4]\\d{6}$";
    public static final Pattern RRN_PATTERN = Pattern.compile(RRN);

    /**
     * 연도 (YYYY)
     */
    public static final String YEAR = "^\\d{4}$";
    public static final Pattern YEAR_PATTERN = Pattern.compile(YEAR);

    /**
     * Y or N
     */
    public static final String YN = "^[YyNn]$";
    public static final Pattern YN_PATTERN = Pattern.compile(YN);

    /**
     * yyyy-MM-dd
     */
    public static final String YYYY_MM_DD = "^\\d{4}-\\d{2}-\\d{2}$";
    public static final Pattern YYYY_MM_DD_PATTERN = Pattern.compile(YYYY_MM_DD);

    /**
     * yyyy-MM-dd 및 공백("")
     */
    public static final String BLANK_YYYY_MM_DD = "^(\\d{4}-\\d{2}-\\d{2})?$";
    public static final Pattern BLANK_YYYY_MM_DD_PATTERN = Pattern.compile(BLANK_YYYY_MM_DD);

    /**
     * 6자리 정수 인증번호 (ex: 123456)
     */
    public static final String SIX_CODE = "^\\d{6}$";
    public static final Pattern SIX_CODE_PATTERN = Pattern.compile(SIX_CODE);

    /**
     * 일반 전화번호 (ex: 2~3자리 - 3~4자리 - 3~4자리)
     */
    public static final String TEL = "^\\d{2,3}-\\d{3,4}-\\d{3,4}$";
    public static final Pattern TEL_PATTERN = Pattern.compile(TEL);

    /**
     * 시간:분 (HH:MM)
     */
    public static final String HOUR_MINUTE = "^(?:[01]\\d|2[0-3]):[0-5]\\d$";
    public static final Pattern MINUTE_SECOND_PATTERN = Pattern.compile(HOUR_MINUTE);

    /**
     * 하이픈(-) 포함 금지 문자열 내에 '-'가 하나라도 있으면 실패
     */
    public static final String NO_HYPHEN = "^[^-]+$";
    public static final Pattern NO_HYPHEN_PATTERN = Pattern.compile(NO_HYPHEN);

    private RegexPatterns() {
        // 인스턴스화 방지
    }
}
