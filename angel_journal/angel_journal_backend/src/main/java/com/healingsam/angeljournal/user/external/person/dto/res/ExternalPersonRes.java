package com.healingsam.angeljournal.user.external.person.dto.res;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.healingsam.angeljournal.common.enums.GenderType;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.external.person.enums.ExternalType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExternalPersonRes {

    @Schema(description = " oid")
    private Integer oid;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Schema(description = "학년")
    private String grade;

    @Schema(description = "반")
    private String className;

    @Schema(description = "")
    private String name;

    @Schema(description = "성별 (M, F)")
    private GenderType gender;

    @Schema(description = "요보호 여부 (Y, N)")
    @JsonProperty(value = "tocareYn")
    private YN tocareYn;

    @Schema(description = "특수 여부 (Y, N)")
    @JsonProperty(value = "specialYn")
    private YN specialYn;

    @Schema(description = "주의 사항")
    private String caution;

    @Schema(description = "건강 상태")
    private String healthMemo;

    @Schema(description = "비고")
    private String note;

    @Schema(description = "ES: 외부학생, EP: 기타외부인")
    private ExternalType type;

    @Schema(description = "등록 연도")
    private String year;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

}
