package com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 기간별 처치 누적 집계 검색 응답
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AdminTreatmentSearchWrapperRes {

    @Schema(description = "테이블1: 학교급별 방문자수")
    private Map<String, Integer> visitorsBySchoolSub;

    @Schema(description = "테이블2: 처치 통계 데이터")
    private List<TreatmentStatDataRes> treatmentStats;

    @Schema(description = "테이블2 합계")
    private TreatmentStatSummaryRes summary;

    /**
     * 기간별 처치 누적 집계 응답 정적 팩토리 메서드
     */
    public static AdminTreatmentSearchWrapperRes from(
            Map<String, Integer> visitorsBySchoolSub,
            List<TreatmentStatDataRes> treatmentStats,
            TreatmentStatSummaryRes summary) {
        return AdminTreatmentSearchWrapperRes.builder()
                .visitorsBySchoolSub(new LinkedHashMap<>(visitorsBySchoolSub))
                .treatmentStats(treatmentStats)
                .summary(summary)
                .build();
    }
}
