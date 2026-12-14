package com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.LinkedHashMap;
import java.util.Map;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 테이블2 합계
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TreatmentStatSummaryRes {

    @Schema(description = "학교급별 합계 통계")
    private Map<String, SchoolSubStatRes> schoolSubStats;

    /**
     * 합계 정적 팩토리 메서드
     */
    public static TreatmentStatSummaryRes from(Map<String, SchoolSubStatRes> schoolSubStats) {
        return TreatmentStatSummaryRes.builder()
                .schoolSubStats(new LinkedHashMap<>(schoolSubStats))
                .build();
    }
}
