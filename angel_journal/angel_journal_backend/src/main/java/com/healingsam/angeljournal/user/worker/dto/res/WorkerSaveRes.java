package com.healingsam.angeljournal.user.worker.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkerSaveRes {

    @Schema(description = "oid")
    private Integer oid;

    @Schema(description = "교직원 번호")
    private String idfyNo;
}
