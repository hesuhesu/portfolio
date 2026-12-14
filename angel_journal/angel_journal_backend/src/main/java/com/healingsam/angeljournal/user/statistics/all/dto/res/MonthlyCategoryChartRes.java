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
 * 월별 카테고리 차트 DTO
 * year-month 기준으로 전체 합계 기준 상위 5개 카테고리 + etc
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonPropertyOrder({"year", "month"})
public class MonthlyCategoryChartRes {

    @Schema(description = "학년도 (YYYY)")
    private String year;

    @Schema(description = "월 (MM)")
    private String month;

    @Schema(description = "카테고리별 환자수 (상위 5개 + etc)")
    @JsonAnyGetter
    private Map<String, Integer> counts;
}
