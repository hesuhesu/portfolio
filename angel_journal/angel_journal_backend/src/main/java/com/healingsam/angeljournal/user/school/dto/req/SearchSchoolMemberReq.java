package com.healingsam.angeljournal.user.school.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SearchSchoolMemberReq {

    @Schema(description = "검색 키워드(이름)")
    private String keyword;

    @Schema(description = "일지 선택 연도 - YYYY")
    @NotBlank
    @Pattern(regexp = RegexPatterns.YEAR, message = "연도 값 형식(YYYY)을 확인해주세요.")
    private String year;

    @Schema(hidden = true)
    private Integer schoolOid;

    @Schema(description = "학교 구분(K, E, M , H)")
    @NotNull(message = "학교 구분 정보가 누락되었습니다.")
    private SchoolSubType schoolSub;
}
