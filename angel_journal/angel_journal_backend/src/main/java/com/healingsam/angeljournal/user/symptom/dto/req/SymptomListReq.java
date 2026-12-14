package com.healingsam.angeljournal.user.symptom.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SymptomListReq {

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "증상계통 코드(증상계통(SC) 코드 목록 데이터 중 code 값")
    @NotNull(message = "증상계통 코드 정보가 누락되었습니다.")
    private String symptomCategoryCode;
}
