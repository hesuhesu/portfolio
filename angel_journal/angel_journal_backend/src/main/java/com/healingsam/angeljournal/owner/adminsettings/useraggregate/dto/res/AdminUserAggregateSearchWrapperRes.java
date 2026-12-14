package com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 관리자 접속자 집계 검색 응답 Wrapper DTO
 * 4개의 서로 다른 테이블 데이터를 통합하여 반환
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "접속자 집계 검색 응답")
public class AdminUserAggregateSearchWrapperRes {

    @Schema(description = "테이블1: 지역별 접속 통계 목록 (일자, 시/도, 구/군, 성별)")
    private List<UserAggregateRegionDataRes> regionStats;

    @Schema(description = "테이블1 합계: 전체 합계 (마지막 로우)")
    private UserAggregateRegionDataRes regionStatsSummary;

    @Schema(description = "테이블2: 접속자 현황 요약 (총 등록인원, 금일, 전일, 현재월, 올해, 계)")
    private UserAggregateStatSummaryRes statSummary;

    @Schema(description = "테이블3: 실시간 접속자 명단 (실시간 조회 시에만 반환)")
    private List<UserAggregateRealtimeUserRes> realtimeUsers;

    @Schema(description = "테이블4: 일일 접속 집계 (날짜, 접속자수)")
    private List<UserAggregateDailyLogRes> dailyLogs;

    private Boolean useGender;
}
