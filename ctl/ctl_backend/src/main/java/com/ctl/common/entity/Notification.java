package com.ctl.common.entity;

import com.ctl.common.entity.enums.NotificationType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "알림 로그")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Notification {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "생성일")
    private LocalDateTime createdAt;

    @Schema(description = "관련 업무 현황 ID (progress_status.id)")
    private Long progressStatusId;

    @Schema(description = "읽음 여부 (true: 읽음, false: 안 읽음)")
    private Boolean isRead;

    @Schema(description = "받는 사람 ID")
    private Long receiverId;

    @Schema(description = "보낸 사람 ID")
    private Long senderId;

    @Schema(description = "알림 상세")
    private String description;

    @Schema(description = "알림 타입 (NEED_APPROVE, VERIFY_ALARM)")
    private NotificationType type;
}
