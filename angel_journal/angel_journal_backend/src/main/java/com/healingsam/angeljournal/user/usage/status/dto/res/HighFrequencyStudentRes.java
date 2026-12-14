package com.healingsam.angeljournal.user.usage.status.dto.res;

import com.healingsam.angeljournal.common.enums.GenderType;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class HighFrequencyStudentRes {

    @Schema(description = "학생 oid")
    private Integer oid;

    @Schema(description = "학생개인번호")
    private String stdIdfyNo;

    @Schema(description = "학년")
    private String grade;

    @Schema(description = "반")
    private String className;

    @Schema(description = "학교 급")
    private SchoolSubType schoolSub;

    @Schema(description = "이름")
    private String name;

    @Schema(description = "성별(M/F)")
    private String gender;

    @Schema(description = "이용횟수")
    private Integer count;

    @Schema(description = "특수 여부")
    private YN specialYn;

    @Schema(description = "요보호 여부")
    private YN tocareYn;

    @Schema(description = "주의 사항")
    private String caution;

    @Schema(description = "건강 상태")
    private String healthMemo;

    @Schema(description = "조회 시작 날짜")
    private String startDate;

    @Schema(description = "조회 종료 날짜")
    private String endDate;
}
