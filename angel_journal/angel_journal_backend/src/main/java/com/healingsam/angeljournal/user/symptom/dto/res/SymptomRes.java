package com.healingsam.angeljournal.user.symptom.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SymptomRes {

    @Schema(description = "증상계통(SC) 공통코드(commcode) oid")
    private Integer commcodeOid;

    @Schema(description = "증상 oid")
    private Integer oid;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Schema(description = "증상 카테고리 코드")
    private String symptomCategoryCode;

//    private Integer orderNum;

    @Schema(description = "증상명")
    private String symptom;

    @Schema(description = "표시 순서")
    private Integer orderNum;
}
