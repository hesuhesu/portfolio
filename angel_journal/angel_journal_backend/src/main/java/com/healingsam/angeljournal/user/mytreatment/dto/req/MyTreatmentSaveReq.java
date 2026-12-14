package com.healingsam.angeljournal.user.mytreatment.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class MyTreatmentSaveReq {

    @Schema(description = "학교 OID")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "일지 기록 oid")
    @NotNull(message = "일지 기록 정보(oid)가 누락되었습니다.")
    private Integer diaryLogOid;
}
