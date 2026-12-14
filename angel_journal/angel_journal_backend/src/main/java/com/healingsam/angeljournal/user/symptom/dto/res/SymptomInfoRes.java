package com.healingsam.angeljournal.user.symptom.dto.res;

import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SymptomInfoRes {

    @Schema(description = "증상 commcode oid")
    private Integer symptomCommcodeOid;

    @Schema(description = "증상 기록 oid", example = "99")
    private Integer symptomLogOid;

    @Schema(description = "증상 계통 코드", example = "A")
    private String code;

    @Schema(description = "증상 이름")
    private String name;

    @Schema(description = "기본 증상 oid")
    private Integer symptomOid;

    @Schema(description = "학교별 증상 oid")
    private Integer symptomBaseOid;

    @Schema(description = "수기 입력 여부(Y/N)")
    private YN symptomHandwritingYn;
}
