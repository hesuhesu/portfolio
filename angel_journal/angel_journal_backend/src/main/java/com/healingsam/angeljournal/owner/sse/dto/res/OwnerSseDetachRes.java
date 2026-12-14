package com.healingsam.angeljournal.owner.sse.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "SSE 강제 종료 결과")
public class OwnerSseDetachRes {

    @Schema(description = "종료된 연결 수", example = "5")
    private int detachedCount;
}
