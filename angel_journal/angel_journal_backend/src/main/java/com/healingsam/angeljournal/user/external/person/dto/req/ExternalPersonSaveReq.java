package com.healingsam.angeljournal.user.external.person.dto.req;

import com.healingsam.angeljournal.common.enums.GenderType;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.domain.ExternalPerson;
import com.healingsam.angeljournal.user.external.person.enums.ExternalType;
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
public class ExternalPersonSaveReq {

    @Schema(description = "학교 oid")
    @NotNull
    private Integer schoolOid;

    @Schema(description = "학교 구분")
    @NotNull
    private SchoolSubType schoolSub;

    @Schema(description = "연도")
    @NotBlank
    @Pattern(regexp = RegexPatterns.YEAR)
    private String year;

    @Schema(description = "학년")
    private String grade;

    @Schema(description = "반 (외부학생의 경우, '외부학생' 으로 고정")
    private String className;

    @Schema(description = "이름")
    @NotBlank(message = "이름을 입력해주세요.")
    private String name;

    @Schema(description = "요보호 여부 (Y/N)")
    private YN tocareYn;

    @Schema(description = "특수반 여부 (Y/N)")
    private YN specialYn;

    @Schema(description = "성별 (F: 여, M: 남)")
    @NotNull(message = "성별을 선택해주세요.")
    private GenderType gender;

    @Schema(description = "건강 상태")
    @Size(max = 1000, message = "건강상태 내용은 최대 1000자 까지 가능합니다.")
    private String healthMemo;

    @Schema(description = "주의 사항")
    @Size(max = 1000, message = "주의사항 내용은 최대 1000자 까지 가능합니다.")
    private String caution;

    @Schema(description = "비고")
    private String note;

    @Schema(description = "ES: 외부학생, EP: 기타외부인")
    @NotNull
    private ExternalType type;

    public ExternalPerson toEntity() {
        return ExternalPerson.builder()
            .grade(this.grade)
            .className(this.className)
            .name(this.name)
            .year(this.year)
            .tocareYn(this.tocareYn.name())
            .specialYn(this.specialYn.name())
            .gender(this.gender.name())
            .healthMemo(this.healthMemo)
            .caution(this.caution)
            .note(this.note)
            .type(this.type)
            .schoolOid(this.schoolOid)
            .schoolSub(this.schoolSub)
            .build();
    }
}
