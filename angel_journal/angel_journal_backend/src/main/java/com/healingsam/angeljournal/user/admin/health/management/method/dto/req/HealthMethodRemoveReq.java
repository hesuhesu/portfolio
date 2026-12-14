package com.healingsam.angeljournal.user.admin.health.management.method.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HealthMethodRemoveReq {

    @Schema(hidden = true)
    private Integer oid;

    @Schema(description = "유저 oid")
    @NotNull(message = "수정자 정보(oid)가 누락되었습니다.")
    private Integer memberOid;

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;
}
