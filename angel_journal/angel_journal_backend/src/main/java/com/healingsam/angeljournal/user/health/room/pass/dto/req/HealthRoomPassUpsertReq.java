package com.healingsam.angeljournal.user.health.room.pass.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class HealthRoomPassUpsertReq {

    @Schema(description = "일지 기록 oid")
    @NotNull
    private Integer diaryLogOid;
}
