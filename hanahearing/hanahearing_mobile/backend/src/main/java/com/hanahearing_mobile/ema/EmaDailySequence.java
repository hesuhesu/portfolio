package com.hanahearing_mobile.ema;

/** EMA 일일 회차 — 0=연습(테스트), 1~4=불시 검사 */
public final class EmaDailySequence {

    public static final int PRACTICE = 0;
    public static final int MIN_REGULAR = 1;
    public static final int MAX_REGULAR = 4;

    private EmaDailySequence() {
    }

    public static boolean isPractice(Integer dailySequence) {
        return dailySequence != null && dailySequence == PRACTICE;
    }

    public static boolean isRegular(Integer dailySequence) {
        return dailySequence != null
                && dailySequence >= MIN_REGULAR
                && dailySequence <= MAX_REGULAR;
    }
}
