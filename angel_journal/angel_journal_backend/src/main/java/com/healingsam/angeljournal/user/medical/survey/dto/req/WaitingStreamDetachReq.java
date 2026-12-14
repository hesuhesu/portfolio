package com.healingsam.angeljournal.user.medical.survey.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/**
 * 진료 대기 SSE 구독 해제 요청.
 * connected 이벤트에서 내려준 subscriptionId 를 전달한다.
 */
@Data
public class WaitingStreamDetachReq {

    @Schema(description = "SSE connected 이벤트의 subscriptionId")
    @NotBlank(message = "구독 ID를 입력해주세요.")
    private String subscriptionId;
}
