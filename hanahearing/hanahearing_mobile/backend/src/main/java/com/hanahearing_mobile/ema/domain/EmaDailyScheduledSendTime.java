package com.hanahearing_mobile.ema.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** EMA 알림 발송 시간 — `mo_ema_daily_scheduled_send_time` */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 알림 발송 시간")
public class EmaDailyScheduledSendTime {

    @Schema(description = "EMA 발송 시간 ID")
    private Long emaDailyScheduledSendTimeId;

    @Schema(description = "일일 회차 순서")
    private Integer dailySequence;

    @Schema(description = "발송 시간")
    private LocalDateTime sendTime;
}
