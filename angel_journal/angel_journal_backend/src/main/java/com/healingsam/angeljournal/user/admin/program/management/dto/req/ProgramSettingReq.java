package com.healingsam.angeljournal.user.admin.program.management.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ProgramSettingReq {

    @Schema(description = "학교 oid")
//    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;
}
