package com.healingsam.angeljournal.user.school.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SchoolAffiliatedStudentReq {

    @Schema(description = "학년")
    @NotBlank(message = "학년 정보를 입력해주세요.")
    private String grade;

    @Schema(description = "반")
    @NotBlank(message = "반 정보를 입력해주세요.")
    private String className;

    @Schema(description = "연도")
    @NotBlank(message = "연도를 입력해주세요.")
    @Pattern(regexp = RegexPatterns.YEAR, message = "연도 형식은 YYYY 이어야 합니다.")
    private String year;

    @Schema(description = "학교 병설 포함 구분(A, K, E, M, H)")
    private String schoolType;

    @Schema(description = "학교 구분(K, E, M, H)")
    @NotBlank
    private String schoolSub;

    @Schema(description = "학생/요보호 등록 정렬(0: 번호순, 1: 이름순)", hidden = true)
    private Integer studentRegistSort;
}
