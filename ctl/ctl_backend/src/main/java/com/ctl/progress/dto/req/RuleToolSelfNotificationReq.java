package com.ctl.progress.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RuleToolSelfNotificationReq {

    @Schema(description = "SSE 알림 타입", example = "RULE_VALIDATION_STARTED")
    @NotBlank
    private String type;

    @Schema(description = "알림 메시지", example = "룰 검증이 시작되었습니다.")
    @NotBlank
    private String message;
}
