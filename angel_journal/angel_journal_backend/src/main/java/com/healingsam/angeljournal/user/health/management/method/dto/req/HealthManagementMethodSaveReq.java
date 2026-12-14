package com.healingsam.angeljournal.user.health.management.method.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class HealthManagementMethodSaveReq {

    @Schema(description = "일지 기록 oid")
    @NotNull
    private Integer diaryLogOid;

//    @Schema(description = "건강관리쪽지 관리 oid")
//    @NotNull
//    private Integer adminHealthManagementMethodOid;
}
