package com.material.notification.dto.req;

import com.material.notification.enums.RequestType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SendNotificationReq {
    @Schema(description = "요청 타입")
    private String requestType;
    @Schema(description = "요청 ID")
    private Long requestId;
    @Schema(description = "받는 사람 uid")
    private String receiverUid;
    @Schema(description = "요청 상태")
    private String status;
}
