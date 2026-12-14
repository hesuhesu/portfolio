package com.healingsam.angeljournal.user.school.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SchoolAffiliatedStudentRes {

    @Schema(description = "학생 oid")
    private Integer oid;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Schema(description = "학년")
    private String grade;

    @Schema(description = "반")
    private String className;

    @Schema(description = "학생 번호")
    private String stdNo;

    @Schema(description = "학생 이름")
    private String name;

    @Schema(description = "학생 성별 (M, F)")
    private String gender;

    @Schema(description = "요보호 여부 (Y, N)")
    private String tocareYn;

    @Schema(description = "특수 여부 (Y, N)")
    private String specialYn;

    @Schema(description = "주의 사항")
    private String caution;

    @Schema(description = "건강 상태")
    private String healthMemo;
}
