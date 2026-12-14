package com.healingsam.angeljournal.user.student.dto.req;

import com.healingsam.angeljournal.common.enums.GenderType;
import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.domain.Student;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentSaveReq {

    @Schema(description = "학교 oid")
    @NotNull
    private Integer schoolOid;

    @Schema(description = "학교 구분")
    @NotNull
    private SchoolSubType schoolSub;

    @Schema(description = "연도")
    @Pattern(regexp = RegexPatterns.YEAR)
    @NotNull
    private String year;

    @Schema(description = "학년")
    @NotBlank(message = "학년 정보를 입력해주세요.")
    private String grade;

    @Schema(description = "반")
    @NotBlank(message = "반 정보를 입력해주세요.")
    private String className;

    @Schema(description = "번호")
    @NotBlank(message = "번호를 입력해주세요.")
    private String stdNo;

    @Schema(description = "이름")
    @NotBlank(message = "이름을 입력해주세요.")
    private String name;

    @Schema(description = "성별(F: 여, M: 남)")
    @NotNull
    private GenderType gender;

    @Schema(description = "요보호 여부")
//    @NotNull(message = "요보호 여부를 확인해주세요.")
    private Boolean tocareYn;

    @Schema(description = "특수반 여부")
//    @NotNull(message = "특수반 여부를 확인해주세요.)")
    private Boolean specialYn;

    @Schema(description = "건강상태")
    @Size(max = 1000, message = "건강상태 내용은 최대 1000자 까지 가능합니다.")
    private String healthMemo;

    @Schema(description = "주의사항")
    @Size(max = 1000, message = "주의사항 내용은 최대 1000자 까지 가능합니다.")
    private String caution;

    @Schema(description = "학생개인번호")
    private String stdidfyNo;

    public Student toEntity() {
        return Student.builder()
            .schoolOid(this.schoolOid)
            .schoolSub(this.schoolSub.name())
            .year(this.year)
            .grade(this.grade)
            .className(this.className)
            .stdNo(this.stdNo)
            .name(this.name)
            .gender(this.gender.name())
            .tocareYn(this.tocareYn == null ? null : this.tocareYn ? "Y" : "N")
            .specialYn(this.specialYn == null ? null : this.specialYn ? "Y" : "N")
            .memo2(null)
            .registMemoid(null)
            .updateMemoid(null)
            .stdidfyNo(this.stdidfyNo)
            .transferedYn("N")
            .transferedDt("N")
            .caution(this.caution)
            .healthMemo(this.healthMemo)
            .build();
    }
}
