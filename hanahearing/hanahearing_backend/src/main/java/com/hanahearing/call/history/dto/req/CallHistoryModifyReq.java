package com.hanahearing.call.history.dto.req;

import com.hanahearing.domain.enums.CallStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CallHistoryModifyReq {

    @Schema(description = "통화 기록 ID")
    @NotNull(message = "통화 기록 ID(callHistoryId) 입력은 필수입니다.")
    private Integer callHistoryId;

    @Schema(description = "통화 이벤트 ID")
    @NotNull(message = "eventId 입력은 필수입니다.")
    private String eventId;

    @Schema(description = "통화 상태")
    @NotNull(message = "통화 상태값 입력은 필수입니다.")
    private CallStatus callStatus;

    @Schema(description = "메모")
    private String memo;

    @Schema(description = "수신 일시")
    @Pattern(regexp = "^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])\\s(0\\d|1\\d|2[0-3]):([0-5]\\d):([0-5]\\d)$",
        message = "수신 일시는 YYYY-MM-DD HH:MM:SS 형식이어야 합니다.")
    private String receivedAt;
}
