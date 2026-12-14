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
@Schema(description = "SSE 연결 통계")
public class OwnerSseConnectionStatsRes {

    @Schema(description = "현재 활성 연결 수", example = "42")
    private int currentConnections;

    @Schema(description = "서버 기동 이후 최대 동시 연결 수", example = "128")
    private int maxConnections;
}
