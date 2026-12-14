package com.hanahearing.domain;

import com.hanahearing.domain.enums.CallStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CallHistory {

    @Schema(description = "통화기록 ID")
    private Integer callHistoryId;

    @Schema(description = "통화 상태")
    private CallStatus callStatus;

    @Schema(description = "메모")
    private String memo;

    @Schema(description = "수신 일시")
    private LocalDateTime receivedAt;

    @Schema(description = "통화 이벤트 callId")
    private String eventId;

    @Schema(description = "전화번호")
    private String phoneNumber;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "가맹점 ID")
    private Integer franchiseId;

    @Schema(description = "사용자 ID")
    private Integer userId;
}