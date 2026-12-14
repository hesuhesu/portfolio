package com.healingsam.angeljournal.user.external.person.dto.req;

import com.healingsam.angeljournal.common.enums.GenderType;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.external.person.enums.ExternalType;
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
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ExternalPersonModifyReq {

    @Schema(description = "외부인 oid")
    @NotNull
    private Integer externalPersonOid;

    @Schema(description = "학교 oid (검증용)")
    @NotNull
    private Integer schoolOid;

    @Schema(description = "연도")
    @NotBlank
    @Pattern(regexp = RegexPatterns.YEAR)
    private String year;

    @Schema(description = "학년")
    private String grade;

    @Schema(description = "반")
    private String className;

    @Schema(description = "이름")
    @NotBlank
    private String name;

    @NotNull
    private GenderType gender;

    @NotNull
    private YN tocareYn;

    @NotNull
    private YN specialYn;

    @Size(max = 1000, message = "건강상태 내용은 최대 1000자 까지 가능합니다.")
    private String healthMemo;

    @Size(max = 1000, message = "주의사항 내용은 최대 1000자 까지 가능합니다.")
    private String caution;

    private String note;

    @NotNull
    private ExternalType type;
}
