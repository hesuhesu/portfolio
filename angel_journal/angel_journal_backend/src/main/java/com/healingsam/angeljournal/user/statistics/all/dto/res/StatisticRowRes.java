package com.healingsam.angeljournal.user.statistics.all.dto.res;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import com.healingsam.angeljournal.user.statistics.common.dto.res.BaseStatisticsRowRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

/**
 * 통계 테이블 행 DTO (all 모듈)
 *
 * BaseStatisticsRowRes<CategorizedCount>를 상속하여 동적 컬럼 구조를 지원합니다.
 * 년-월-성별별 카테고리/증상 환자수 + 수기입력 마킹을 포함합니다.
 *
 * @author Claude (Code Generation)
 * @since 2025-11-20
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
@JsonPropertyOrder({"schoolOid", "schoolSub", "year", "month", "gender", "total"})
public class StatisticRowRes extends BaseStatisticsRowRes<StatisticRowRes.CategorizedCount> {

    @Schema(description = "학교 OID (null이면 전체)")
    private Integer schoolOid;

    @Schema(description = "학교 부서 코드 (null이면 전체)")
    private String schoolSub;

    @Schema(description = "학년도 (YYYY)")
    private String year;

    @Schema(description = "월 (MM)")
    private String month;

    @Schema(description = "성별 (M: 남, F: 여, ALL: 계) - 성별 미포함 시 null")
    private String gender;

    /**
     * 카테고리별 환자 수 + 수기입력 여부 + 수기입력 값 + 합계
     * StatisticRowRes의 counts Map 값으로 사용됨
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @lombok.Builder
    public static class CategorizedCount {

        @Schema(description = "집계 환자 수 (SQL 결과)")
        private Integer count;

        @Schema(description = "수기입력 여부 (true=수기입력됨, false=실시간 집계)")
        private Boolean isManualInput;

        @Schema(description = "수기입력된 값 (isManualInput=true일 때만 값, 아니면 0)")
        private Integer manualInput;

        @Schema(description = "합계 (count + manualInput)")
        private Integer total;
    }
}
