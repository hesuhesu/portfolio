package com.healingsam.angeljournal.user.school.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Data
@Builder
public class SchoolAffiliatedWorkerReq {

    @Schema(description = "카테고리 (교원: T, 직원: E)")
    private Category category;

    @Schema(description = "연도")
    @NotBlank(message = "연도를 입력해주세요.")
    @Pattern(regexp = RegexPatterns.YEAR, message = "연도 형식은 YYYY 이어야 합니다.")
    private String year;

    @Getter
    @RequiredArgsConstructor
    public static enum Category {
        T("T"), E("E");
        private final String value;
    }
}
