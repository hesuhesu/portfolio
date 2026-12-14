package com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req;

/**
 * 날짜 순서 정렬 기능을 제공하는 인터페이스
 * Top 10 조회 요청 시 startDate와 endDate의 순서를 자동으로 정렬
 */
public interface DateOrderable {
    /**
     * startDate와 endDate를 비교하여 순서가 바뀐 경우 교환
     * startDate > endDate인 경우 두 값을 swap
     */
    void setDateOrder();
}
