package com.healingsam.angeljournal.user.worker.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkerHealthModifyReq {

    @Schema(hidden = true)
    private Integer workerOid;

    @Schema(description = "건강 상태")
    @Size(max = 1000, message = "건상상태 내용은 최대 1000자 까지 가능합니다.")
    private String healthMemo;

    @Schema(description = "주의사항")
    @Size(max = 1000, message = "주의사항 내용은 최대 1000자 까지 가능합니다.")
    private String caution;
}
