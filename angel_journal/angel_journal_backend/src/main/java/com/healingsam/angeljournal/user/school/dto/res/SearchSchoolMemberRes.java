package com.healingsam.angeljournal.user.school.dto.res;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.school.dto.req.SchoolAffiliatedWorkerReq.Category;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "학생/교직원 통합 검색 응답 DTO")
public class SearchSchoolMemberRes {

    @Schema(description = "구분 (W: 교직원, S: 학생)")
    private String type;

    @Schema(description = "학생/교직원 oid")
    private int oid;

    @Schema(description = "학교 oid")
    private int schoolOid;

    @Schema(description = "학급/부서명")
    private String classroom;

    @Schema(description = "이름")
    private String name;

    @Schema(description = "성별(M: 남, F: 여)")
    private String gender;

    private YN tocareYn;

    private YN specialYn;

    private String className;

    private String grade;

    private Category category;
}
