package com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "지역별 증상 집계 데이터")
public class AdminSymptomRegionDataRes {

    @Schema(description = "지역명", example = "서울특별시")
    private String region;

    @Schema(description = "성별 (M:남, F:여, 계:전체, null:성별 미구분)", example = "M")
    private String gender;

    @Schema(description = "방문자 수", example = "200")
    private Integer visitorCount;

    @Schema(description = "증상 기록 횟수 합계", example = "600")
    private Integer totalCount;

    @Schema(description = "증상별 상세 정보 목록 (15개: A~N, HS) - regionRatio 포함")
    private List<SymptomDetailRes> symptoms;

    /**
     * 빈 데이터 생성용 static factory method
     * EmptyDataBuilder에서 사용
     */
    public static AdminSymptomRegionDataRes forEmpty(
            String region,
            String gender,
            List<SymptomDetailRes> symptoms) {
        return AdminSymptomRegionDataRes.builder()
                .region(region)
                .gender(gender)
                .visitorCount(0)
                .totalCount(0)
                .symptoms(symptoms)
                .build();
    }

    /**
     * 집계 데이터 생성용 static factory method
     * SymptomAggregator에서 사용
     */
    public static AdminSymptomRegionDataRes fromAggregation(
            String region,
            String gender,
            Integer visitorCount,
            Integer totalCount,
            List<SymptomDetailRes> symptoms) {
        return AdminSymptomRegionDataRes.builder()
                .region(region)
                .gender(gender)
                .visitorCount(visitorCount)
                .totalCount(totalCount)
                .symptoms(symptoms)
                .build();
    }

    /**
     * 합계 행 생성용 static factory method
     * SummaryCalculator에서 사용
     */
    public static AdminSymptomRegionDataRes forSummary(
            Integer visitorCount,
            Integer totalCount,
            List<SymptomDetailRes> symptoms) {
        return AdminSymptomRegionDataRes.builder()
                .region("합계")
                .gender(null)
                .visitorCount(visitorCount)
                .totalCount(totalCount)
                .symptoms(symptoms)
                .build();
    }
}
