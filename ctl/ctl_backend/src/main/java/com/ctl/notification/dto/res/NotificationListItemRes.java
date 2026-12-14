package com.ctl.notification.dto.res;

import com.ctl.common.entity.enums.NotificationType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 알림 목록 조회 응답 — 헤더 알림 패널 표시용 join 필드 포함.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NotificationListItemRes {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "생성일")
    private LocalDateTime createdAt;

    @Schema(description = "관련 업무 현황 ID")
    private Long progressStatusId;

    @Schema(description = "읽음 여부")
    private Boolean isRead;

    @Schema(description = "받는 사람 ID")
    private Long receiverId;

    @Schema(description = "보낸 사람 ID (승인 요청자)")
    private Long senderId;

    @Schema(description = "알림 상세")
    private String description;

    @Schema(description = "알림 타입 (NEED_APPROVE, VERIFY_ALARM)")
    private NotificationType type;

    @Schema(description = "요청자 이름 (발신자 → 업로드 담당자 순 fallback)")
    private String senderName;

    @Schema(description = "B/L No.")
    private String billOfLandingNumber;

    @Schema(description = "Invoice No.")
    private String invoiceNo;

    @Schema(description = "승인 요청일")
    private LocalDate requestDate;

    @Schema(description = "문서 상태 (WAITING, REQUEST, COMPLETE)")
    private String status;

    @Schema(description = "긴급 여부")
    private Boolean isEmergency;

    @Schema(description = "승인자 이름")
    private String approverName;

    @Schema(description = "승인자 직책")
    private String approverPosition;
}
