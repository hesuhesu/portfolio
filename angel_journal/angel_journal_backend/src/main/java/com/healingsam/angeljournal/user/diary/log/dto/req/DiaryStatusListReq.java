package com.healingsam.angeljournal.user.diary.log.dto.req;

import com.healingsam.angeljournal.common.enums.GenderType;
import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.diary.log.file.dto.res.DiaryLogFileRes;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "일지 로그 응답 DTO")
public class DiaryStatusListReq {

    @Schema(description = "학교 oid")
    @NotNull
    private Integer schoolOid;

    @Schema(description = "학생 대상 여부(boolean)")
    @NotNull
    private Boolean hasStudent;

    @Schema(description = "교직원 대상 여부(boolean)")
    @NotNull
    private Boolean hasWorker;

    @Schema(description = "요보호 대상 여부(boolean)")
    @NotNull
    private Boolean hasToCare;

    @Schema(description = "특수반 대상 여부(boolean)")
    @NotNull
    private Boolean hasSpecial;

    @Schema(hidden = true)
    private String originSchoolSub;

    @Schema(description = "학교 급")
    private SchoolSubType schoolSub;

    @Schema(description = "학년")
    private String grade;

    @Schema(description = "반")
    private String className;

    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String startDate;

    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String endDate;

    @Schema(description = "증상")
    private String symptom;

    @Schema(description = "처치")
    private String treatment;

    @Schema(description = "환자 이름")
    private String name;

    @Schema(description = "처치자 이름")
    private String treater;
}
