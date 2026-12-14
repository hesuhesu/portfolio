package com.hanahearing.call.history.dto.res;

import com.hanahearing.domain.enums.CallStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

@Data
public class CallHistoryModifyRes {

    @Schema(description = "등록 성공: 1 실패: 0")
    private Integer status;

    @Schema(description = "통화 기록 ID")
    private Integer callHistoryId;

    @Schema(description = "통화 상태")
    private CallStatus callStatus;

    @Schema(description = "통화 이벤트 ID")
    private String eventId;
}
