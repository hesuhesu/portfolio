package com.healingsam.angeljournal.owner.adminsettings.symptom.aggregation;

import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.SymptomDetailRes;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

/**
 * 증상 집계 결과를 담는 컨텍스트 클래스
 * SymptomAggregator에서 계산된 결과를 DTO로 변환하기 위한 중간 데이터 구조
 */
@Getter
@Builder
public class AggregationContext {
    /**
     * 그룹 키 (학교급명 또는 지역명)
     */
    private final String groupKey;

    /**
     * 성별 (M, F, 계, null)
     */
    private final String gender;

    /**
     * 방문자 수
     */
    private final int visitorCount;

    /**
     * 횟수 합계
     */
    private final int totalCount;

    /**
     * 증상 리스트 (15개)
     */
    private final List<SymptomDetailRes> symptoms;
}
