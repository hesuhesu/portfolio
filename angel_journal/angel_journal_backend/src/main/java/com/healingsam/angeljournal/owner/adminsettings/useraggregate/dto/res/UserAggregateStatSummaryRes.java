package com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 접속자 집계 - 접속자 현황 요약 응답 DTO (테이블2)
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "접속자 현황 요약")
public class UserAggregateStatSummaryRes {

    @Schema(description = "총 등록인원", example = "5000")
    private Integer totalRegistered;

    @Schema(description = "금일 접속자", example = "150")
    private Integer todayVisitors;

    @Schema(description = "전일 접속자", example = "120")
    private Integer yesterdayVisitors;

    @Schema(description = "현재월 접속자", example = "3500")
    private Integer thisMonthVisitors;

    @Schema(description = "올해 접속자", example = "45000")
    private Integer thisYearVisitors;

    @Schema(description = "계 (전체 누적)", example = "128000")
    private Integer totalVisitors;

    /**
     * 기본값 초기화 (NULL 방지)
     */
    public static UserAggregateStatSummaryRes initializeDefault() {
        return UserAggregateStatSummaryRes.builder()
                .totalRegistered(0)
                .todayVisitors(0)
                .yesterdayVisitors(0)
                .thisMonthVisitors(0)
                .thisYearVisitors(0)
                .totalVisitors(0)
                .build();
    }
}
