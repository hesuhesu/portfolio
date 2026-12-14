package com.healingsam.angeljournal.user.statistics.hospital.dto.req;

import com.healingsam.angeljournal.user.statistics.common.dto.req.StatisticsSearchRequest;
import com.healingsam.angeljournal.user.statistics.common.enums.AggregationBasis;
import com.healingsam.angeljournal.user.statistics.common.enums.GenderFilter;
import com.healingsam.angeljournal.user.statistics.common.enums.WorkerInclude;
import com.healingsam.angeljournal.user.statistics.common.enums.TransferType;
import com.healingsam.angeljournal.user.statistics.hospital.validator.ValidateFilterParams;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.annotation.Nullable;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 병원 이송 통계 조회 Request DTO (v2.0)
 *
 * aggregationBasis에 따라 필터 파라미터가 달라집니다:
 * - GRADE: genderIncluded 사용
 * - CLASS: gender 사용 (M/F/ALL)
 * - MONTH: gender + includeWorker 사용
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ValidateFilterParams  // Custom validator
public class HospitalTransferStatisticsSearchReq implements StatisticsSearchRequest {

    @Schema(description = "대상 학교 OID (필수)", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "학교 OID는 필수입니다.")
    private Integer schoolOid;

    @Schema(description = "학교급 코드 (E:초등, M:중등, H:고등, U:대학, K:유아원, S:특수, null이면 전체)", example = "E")
    private String schoolSub;

    @Schema(description = "집계 기준 (GRADE:학년별, CLASS:반별, MONTH:월별)", example = "GRADE")
    @NotNull(message = "집계 기준은 필수입니다.")
    private AggregationBasis aggregationBasis;

    @Schema(description = "시작 년월일 (yyyymmdd)", example = "20240301")
    @NotBlank(message = "시작 날짜는 필수입니다.")
    @Pattern(regexp = "^\\d{8}$", message = "시작 날짜는 yyyymmdd 형식이어야 합니다.")
    private String startDate;

    @Schema(description = "종료 년월일 (yyyymmdd)", example = "20241231")
    @NotBlank(message = "종료 날짜는 필수입니다.")
    @Pattern(regexp = "^\\d{8}$", message = "종료 날짜는 yyyymmdd 형식이어야 합니다.")
    private String endDate;

    // ===== GRADE 기준용 =====
    @Schema(
        description = "성별 포함 여부 (GRADE 기준에만 사용)",
        example = "true",
        requiredMode = Schema.RequiredMode.NOT_REQUIRED
    )
    @Nullable
    private Boolean genderIncluded;

    @Schema(description = "외부학생 포함 여부")
    private Boolean externalStudentIncluded = false;

    @Schema(description = "기타외부인 포함 여부")
    private Boolean externalPersonIncluded = false;

    // ===== CLASS/MONTH 기준용 =====
    @Schema(
        description = "성별 필터 (CLASS/MONTH 기준에만 사용) - ALL(전체)/M(남)/F(여)",
        example = "ALL",
        requiredMode = Schema.RequiredMode.NOT_REQUIRED
    )
    @Nullable
    private GenderFilter gender;

    // ===== MONTH 기준용 =====
    @Schema(
        description = "교직원 포함 여부 (MONTH 기준에만 사용)",
        example = "INCLUDE",
        requiredMode = Schema.RequiredMode.NOT_REQUIRED
    )
    @Nullable
    private WorkerInclude includeWorker;

    // ===== 이송 타입 (모든 기준에서 사용 가능) =====
    @Schema(
        description = "이송/조치 타입 (G:병원이송, F:추후조치)",
        example = "G",
        requiredMode = Schema.RequiredMode.NOT_REQUIRED
    )
    @Nullable
    private TransferType transferType;

    // ===== Convenience Methods =====

    /**
     * GRADE 기준일 때 성별 포함 여부
     */
    public Boolean getGenderIncludedForGrade() {
        if (aggregationBasis != AggregationBasis.GRADE) {
            return false;
        }
        return genderIncluded != null ? genderIncluded : false;
    }

    /**
     * CLASS/MONTH 기준일 때 성별 필터
     */
    public GenderFilter getGenderForClassOrMonth() {
        if (aggregationBasis == AggregationBasis.CLASS ||
            aggregationBasis == AggregationBasis.MONTH) {
            return gender != null ? gender : GenderFilter.ALL;
        }
        return GenderFilter.ALL;
    }

    /**
     * MONTH 기준일 때 교직원 포함 여부
     */
    public boolean isIncludeWorkerForMonth() {
        if (aggregationBasis != AggregationBasis.MONTH) {
            return false;
        }
        return includeWorker != null ? includeWorker.isIncluded() : true;
    }

    /**
     * 이송 타입 코드 조회 (기본값: G)
     */
    public TransferType getTransferTypeOrDefault() {
        return transferType != null ? transferType : TransferType.HOSPITALIZATION;
    }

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
