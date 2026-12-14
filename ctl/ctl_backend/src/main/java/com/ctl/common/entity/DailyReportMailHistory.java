package com.ctl.common.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "데일리 리포트 메일 처리 이력")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DailyReportMailHistory {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "메일 Message-ID")
    private String messageId;

    @Schema(description = "메일 제목")
    private String subject;

    @Schema(description = "발신 주소")
    private String fromAddress;

    @Schema(description = "메일 수신 일시")
    private LocalDateTime receivedAt;

    @Schema(description = "처리 일시")
    private LocalDateTime processedAt;

    @Schema(description = "처리 상태")
    private String status;

    @Schema(description = "실패 사유")
    private String errorMessage;
}
