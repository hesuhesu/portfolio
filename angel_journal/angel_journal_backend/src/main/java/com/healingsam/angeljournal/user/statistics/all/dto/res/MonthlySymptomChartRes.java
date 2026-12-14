package com.healingsam.angeljournal.user.statistics.all.dto.res;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

/**
 * 월별 증상 차트 DTO
 * year-month 기준으로 카테고리별 상위 5개 증상 + etc
 * categoryCode는 외부에서 Map key로 관리됨
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonPropertyOrder({"year", "month"})
public class MonthlySymptomChartRes {

    @Schema(description = "학년도 (YYYY)")
    private String year;

    @Schema(description = "월 (MM)")
    private String month;

    @Schema(description = "증상별 환자수 (상위 5개 증상 + etc)")
    @JsonAnyGetter
    private Map<String, Integer> counts;
}
