package com.healingsam.angeljournal.user.main.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MainUserReq {

    @Schema(description = "이름 (입력한)")
    @NotBlank(message = "검색할 이름을 입력해주세요.")
    private String name;

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "조회 대상 연도(YYYY)")
    @NotBlank(message = "조회 대상 연도를 입력해주세요.")
    @Pattern(regexp = RegexPatterns.YEAR, message = "연도 형식은 YYYY 이어야 합니다.")
    private String year;

    @Schema(description = "학교 구분(K, E, M , H)")
    private SchoolSubType schoolSub;
}
