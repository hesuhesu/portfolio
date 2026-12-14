package com.healingsam.angeljournal.owner.sse.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
@Schema(description = "SSE 테스트 메시지 발송 요청")
public class OwnerSseTestMessageReq {

    @NotNull
    @Schema(description = "대상 기관(학교) OID", example = "101", requiredMode = Schema.RequiredMode.REQUIRED)
    private Integer schoolOid;

    @Schema(description = "SSE 이벤트명", example = "test", defaultValue = "test")
    private String eventName = "test";

    @NotBlank
    @Schema(description = "테스트 메시지 본문", example = "Owner SSE 테스트", requiredMode = Schema.RequiredMode.REQUIRED)
    private String message;
}
