package com.healingsam.angeljournal.user.statistics.all.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 통계 데이터 수기입력 삭제 요청
 *
 * 현재 조회 조건을 받아 해당 조건의 모든 수기입력 데이터를 삭제
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ManualStatDeleteReq {

    @Schema(description = "대상 학교 OID (null이면 사용자 권한의 모든 학교)")
    private Integer schoolOid;

    @Schema(description = "학교 구분 (K=유치원, E=초등, M=중등, H=고등, U=대학)", example = "E")
    @NotBlank(message = "학교 구분은 필수입니다.")
    @Pattern(regexp = "^(K|E|M|H|U|C|S)$", message = "학교 구분은 K, E, M, H, U 중 하나여야 합니다.")
    private String schoolSub;

    @Schema(description = "시작 년월 (YYYYMM)")
    @NotBlank(message = "시작 년월은 필수입니다.")
    private String startYearMonth;

    @Schema(description = "종료 년월 (YYYYMM)")
    @NotBlank(message = "종료 년월은 필수입니다.")
    private String endYearMonth;

    @Schema(description = "성별 포함 여부")
    @NotNull(message = "성별 포함 여부는 필수입니다.")
    private Boolean genderIncluded;

    /**
     * startYearMonth에서 year 추출
     */
    public String getStartYear() {
        return startYearMonth.substring(0, 4);
    }

    /**
     * startYearMonth에서 month 추출
     */
    public String getStartMonth() {
        return startYearMonth.substring(4, 6);
    }

    /**
     * endYearMonth에서 year 추출
     */
    public String getEndYear() {
        return endYearMonth.substring(0, 4);
    }

    /**
     * endYearMonth에서 month 추출
     */
    public String getEndMonth() {
        return endYearMonth.substring(4, 6);
    }
}
