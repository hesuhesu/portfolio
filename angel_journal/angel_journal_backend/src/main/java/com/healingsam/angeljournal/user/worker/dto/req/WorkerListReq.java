package com.healingsam.angeljournal.user.worker.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import com.healingsam.angeljournal.user.student.enums.StudentTarget;
import com.healingsam.angeljournal.user.worker.enums.WorkerTarget;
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
public class WorkerListReq {

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

//    @Schema(description = "학교 급")
//    @NotNull
//    private SchoolSubType schoolSub;

    @Schema(description = "학년도")
    @Pattern(regexp = RegexPatterns.YEAR)
    private String year;

    @Schema(description = "조회 대상 (필터)", allowableValues = {"CARE", "CAUTION",
        "HEALTH_MEMO"})
    private WorkerTarget target;

    @Schema(description = "이름 (필터)")
    private String name;

    @Schema(description = "상태 (필터)")
    private String state;

    @Schema(hidden = true)
    private Integer limit;

    @Schema(hidden = true)
    private Integer offset;

    @Schema(description = "교직원 등록 및 현황 정렬(0: 등록순, 1: 이름순)", hidden = true)
    private Integer employeeRegistSort;
}
