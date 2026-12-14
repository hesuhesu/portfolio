package com.healingsam.angeljournal.user.statistics.common.dto.req;

import com.healingsam.angeljournal.user.statistics.common.enums.AggregationBasis;

/**
 * 통계 조회 요청 공통 인터페이스
 *
 * grade, hospital 모듈의 Search Request DTO가 구현해야 하는 계약입니다.
 * 모든 통계 조회 API는 다음의 기본 필터링을 지원합니다:
 *
 * - 학교 필터링 (schoolOid)
 * - 학교급 필터링 (schoolSub)
 * - 집계 기준 (aggregationBasis)
 * - 날짜 범위 (startDate, endDate)
 *
 * @author Claude (Code Generation)
 * @since 2025-11-20
 */
public interface StatisticsSearchRequest {

    /**
     * 대상 학교 OID
     *
     * @return null이면 권한 있는 첫 번째 학교, 지정값이면 해당 학교
     */
    Integer getSchoolOid();

    /**
     * 학교급 코드
     *
     * @return null이면 전체 학교급, 지정값이면 E(초)/M(중)/H(고)/U(대)/K(유)/S(특)
     */
    String getSchoolSub();

    /**
     * 집계 기준
     *
     * @return GRADE(학년별), CLASS(반별), MONTH(월별) 중 하나 (필수)
     */
    AggregationBasis getAggregationBasis();

    /**
     * 시작 날짜 (yyyymmdd 형식)
     *
     * @return 시작 날짜 (필수)
     */
    String getStartDate();

    /**
     * 종료 날짜 (yyyymmdd 형식)
     *
     * @return 종료 날짜 (필수)
     */
    String getEndDate();
}
