package com.healingsam.angeljournal.user.school.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SchoolClassReq {

    @Schema(description = "학교 병설 포함 구분(A, K, E, M, H)")
    private String schoolType;

    @Schema(description = "학교 구분(K, E, M, H)")
    private String schoolSub;

    @Schema(description = "학교 반")
    @NotBlank(message = "학년 정보를 입력해주세요.")
    private String grade;

    @Schema(description = "일지 선택 연도 - YYYY")
    @NotBlank
    @Pattern(regexp = RegexPatterns.YEAR, message = "연도 값 형식(YYYY)을 확인해주세요.")
    private String year;
}
