package com.healingsam.angeljournal.user.statistics.all.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

/**
 * 전체 계통 통계 검색 요청 DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StatisticsSearchReq {

    @Schema(description = "대상 학교 OID (null이면 전체 학교)", example = "12345")
    private Integer schoolOid;

    @Schema(description = "학교급 코드 (null이면 전체 학교급, K:유치원, E:초등, M:중등, H:고등)", example = "E")
    private String schoolSub;

    @Schema(description = "성별 구분 표시 여부 (true: 남/여/합계 3가지 행, false: 합계만)", example = "true")
    private Boolean genderIncluded = true;

    @Schema(description = "교직원 포함 여부 (true: 학생+교직원, false: 학생만)", example = "true")
    private Boolean workerIncluded = true;

    @Schema(description = "외부학생 포함 여부")
    private Boolean externalStudentIncluded = false;

    @Schema(description = "기타외부인 포함 여부")
    private Boolean externalPersonIncluded = false;

    @Schema(description = "시작 년월 (YYYYMM 형식)", example = "202403")
    @NotBlank(message = "시작 년월은 필수입니다.")
    @Pattern(regexp = "^\\d{6}$", message = "시작 년월은 YYYYMM 형식이어야 합니다.")
    private String startYearMonth;

    @Schema(description = "종료 년월 (YYYYMM 형식)", example = "202412")
    @NotBlank(message = "종료 년월은 필수입니다.")
    @Pattern(regexp = "^\\d{6}$", message = "종료 년월은 YYYYMM 형식이어야 합니다.")
    private String endYearMonth;

    @Schema(hidden = true)
    private String symptomCategoryCode;

}
