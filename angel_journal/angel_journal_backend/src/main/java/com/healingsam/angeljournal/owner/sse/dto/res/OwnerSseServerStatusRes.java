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
@Schema(description = "SSE 서버 상태")
public class OwnerSseServerStatusRes {

    @Schema(description = "진료 대기 SSE 활성 여부", example = "true")
    private boolean enabled;

    @Schema(description = "SseEmitter 타임아웃(ms)", example = "3600000")
    private long emitterTimeoutMs;

    @Schema(description = "Heartbeat 주기(ms)", example = "30000")
    private long heartbeatIntervalMs;

    @Schema(description = "현재 활성 연결 수", example = "42")
    private int currentConnections;

    @Schema(description = "서버 기동 이후 최대 동시 연결 수", example = "128")
    private int maxConnections;

    @Schema(description = "연결이 있는 기관(학교) 수", example = "12")
    private int connectedSchoolCount;
}
