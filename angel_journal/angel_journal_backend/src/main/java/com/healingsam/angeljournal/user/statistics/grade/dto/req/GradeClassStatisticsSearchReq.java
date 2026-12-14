package com.healingsam.angeljournal.user.statistics.grade.dto.req;

import com.healingsam.angeljournal.user.statistics.common.dto.req.StatisticsSearchRequest;
import com.healingsam.angeljournal.user.statistics.common.enums.AggregationBasis;
import com.healingsam.angeljournal.user.statistics.common.enums.GenderFilter;
import com.healingsam.angeljournal.user.statistics.common.enums.WorkerInclude;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 학년/반/월별 통계 검색 요청 DTO (v2.1)
 * <p>
 * 기준(aggregationBasis)에 따라 응답 구조와 필터 파라미터가 달라집니다: - GRADE: 학년별 집계 (genderIncluded로 요약 행 생성) -
 * CLASS: 반별 집계 (genderFilter로 SQL 필터링) - MONTH: 월별 집계 (genderFilter + workerInclude로 SQL 필터링)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GradeClassStatisticsSearchReq implements StatisticsSearchRequest {

    @Schema(description = "대상 학교 OID", example = "12345", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "학교 OID는 필수입니다.")
    private Integer schoolOid;

    @Schema(description = "학교급 코드 (null이면 전체 학교급, E:초등, M:중등, H:고등)", example = "E")
    private String schoolSub;

    @Schema(
        description = "집계 기준 (GRADE:학년별, CLASS:반별, MONTH:월별)",
        example = "GRADE"
    )
    @NotNull(message = "집계 기준은 필수입니다.")
    private AggregationBasis aggregationBasis;

    @Schema(description = "시작 년월일 (yyyymmdd 형식)", example = "20240301")
    @NotBlank(message = "시작 날짜는 필수입니다.")
    @Pattern(regexp = "^\\d{8}$", message = "yyyymmdd 형식이어야 합니다.")
    private String startDate;

    @Schema(description = "종료 년월일 (yyyymmdd 형식)", example = "20241231")
    @NotBlank(message = "종료 날짜는 필수입니다.")
    @Pattern(regexp = "^\\d{8}$", message = "yyyymmdd 형식이어야 합니다.")
    private String endDate;

    @Schema(
        description = "성별 포함 여부 (GRADE 기준 전용, true이면 M/F/ALL 3줄, false이면 ALL 1줄)",
        example = "true"
    )
    private Boolean genderIncluded;

    @Schema(
        description = "성별 필터 (CLASS/MONTH 기준용, ALL:전체, M:남자만, F:여자만)",
        example = "ALL"
    )
    private GenderFilter genderFilter;

    @Schema(description = "외부학생 포함 여부")
    private Boolean externalStudentIncluded = false;

    @Schema(description = "기타외부인 포함 여부")
    private Boolean externalPersonIncluded = false;

    @Schema(
        description = "교직원 포함 여부 (MONTH 기준 전용, INCLUDE:포함, EXCLUDE:제외)",
        example = "EXCLUDE"
    )
    private WorkerInclude workerInclude;

    @Override
    public Integer getSchoolOid() {
        return this.schoolOid;
    }

    @Override
    public String getSchoolSub() {
        return this.schoolSub;
    }

    @Override
    public AggregationBasis getAggregationBasis() {
        return this.aggregationBasis;
    }

    @Override
    public String getStartDate() {
        return this.startDate;
    }

    @Override
    public String getEndDate() {
        return this.endDate;
    }
}
