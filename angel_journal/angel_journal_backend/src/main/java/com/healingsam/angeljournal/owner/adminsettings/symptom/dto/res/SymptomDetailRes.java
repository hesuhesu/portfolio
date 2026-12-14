package com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "증상 상세 정보")
public class SymptomDetailRes {

    @Schema(description = "증상 코드 (A~N, HS)", example = "A")
    private String code;

    @Schema(description = "증상명", example = "외상")
    private String name;

    @Schema(description = "증상 기록 횟수", example = "30")
    private Integer count;

    @Schema(description = "증상별 비율 (%) - 해당 증상 횟수 / 전체 횟수", example = "23.8")
    private Double ratio;

    @Schema(description = "지역별 비율 (%) - 해당 지역 증상 횟수 / 전국 해당 증상 횟수 (지역별 집계에만 사용)", example = "100.0")
    private Double regionRatio;

    /**
     * 증상 상세 정보 생성용 static factory method
     * EmptyDataBuilder, SymptomAggregator, SummaryCalculator에서 사용
     *
     * @param code 증상 코드
     * @param name 증상명
     * @param count 증상 기록 횟수
     * @param ratio 증상별 비율
     * @param regionRatio 지역별 비율 (nullable, 지역별 집계에만 사용)
     */
    public static SymptomDetailRes of(
            String code,
            String name,
            Integer count,
            Double ratio,
            Double regionRatio) {
        return SymptomDetailRes.builder()
                .code(code)
                .name(name)
                .count(count)
                .ratio(ratio)
                .regionRatio(regionRatio)
                .build();
    }
}
