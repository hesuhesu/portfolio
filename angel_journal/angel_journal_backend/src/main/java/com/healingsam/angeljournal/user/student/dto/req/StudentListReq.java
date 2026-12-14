package com.healingsam.angeljournal.user.student.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import com.healingsam.angeljournal.user.student.enums.StudentTarget;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class StudentListReq {

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "학교 급")
    @NotNull
    private SchoolSubType schoolSub;

    @Schema(description = "학년도")
    @Pattern(regexp = RegexPatterns.YEAR)
    private String year;

    @Schema(description = "조회 대상 (필터)", allowableValues = {"CARE", "SPECIAL", "CAUTION",
        "HEALTH_MEMO"})
    private StudentTarget target;

    @Schema(description = "이름 (필터)")
    private String name;

    @Schema(description = "상태 (필터)")
    private String state;

    @Schema(hidden = true)
    private Integer limit;

    @Schema(hidden = true)
    private Integer offset;

    @Schema(description = "학생/여보소 등록 정렬(0: 번호순, 1: 이름순)", hidden = true)
    private Integer studentRegistSort;
}
