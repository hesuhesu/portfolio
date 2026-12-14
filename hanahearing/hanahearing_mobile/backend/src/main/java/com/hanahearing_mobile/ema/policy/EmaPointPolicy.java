package com.hanahearing_mobile.ema.policy;

/** EMA 청취기록 포인트 적립 정책 */
public final class EmaPointPolicy {

    /** mo_point_history.detail 구분 — 객관식 차수 완료 */
    public static final String DETAIL_SURVEY_COMPLETE = "EMA_COMPLETE";

    /** mo_point_history.detail 구분 — 자율기록 차수 완료 */
    public static final String DETAIL_FREE_COMMENT = "EMA_COMMENT";

    private EmaPointPolicy() {
    }
}
