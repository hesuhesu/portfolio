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
@Schema(description = "학교급별 증상 집계 데이터")
public class AdminSymptomTargetDataRes {

    @Schema(description = "대상 유형 (유치원, 초등, 중등, 고등, 특수교육대상자, 요보호학생, 교직원, 산업체근로자)", example = "초등")
    private String targetType;

    @Schema(description = "성별 (M:남, F:여, 계:전체, null:성별 미구분)", example = "M")
    private String gender;

    @Schema(description = "방문자 수", example = "150")
    private Integer visitorCount;

    @Schema(description = "증상 기록 횟수 합계", example = "450")
    private Integer totalCount;

    @Schema(description = "증상별 상세 정보 목록 (15개: A~N, HS)")
    private List<SymptomDetailRes> symptoms;

    /**
     * 빈 데이터 생성용 static factory method
     * EmptyDataBuilder에서 사용
     */
    public static AdminSymptomTargetDataRes forEmpty(
            String targetType,
            String gender,
            List<SymptomDetailRes> symptoms) {
        return AdminSymptomTargetDataRes.builder()
                .targetType(targetType)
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
    public static AdminSymptomTargetDataRes fromAggregation(
            String targetType,
            String gender,
            Integer visitorCount,
            Integer totalCount,
            List<SymptomDetailRes> symptoms) {
        return AdminSymptomTargetDataRes.builder()
                .targetType(targetType)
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
    public static AdminSymptomTargetDataRes forSummary(
            Integer visitorCount,
            Integer totalCount,
            List<SymptomDetailRes> symptoms) {
        return AdminSymptomTargetDataRes.builder()
                .targetType("합계")
                .gender(null)
                .visitorCount(visitorCount)
                .totalCount(totalCount)
                .symptoms(symptoms)
                .build();
    }
}
