package com.material.notification.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetMyNotificationListRes {
    @Schema(description = "알림 pk")
    private Long id;
    @Schema(description = "요청 타입 (1이면 자재 요청 2이면 구매요청)")
    private Long requestType;
    @Schema(description = "요청 pk")
    private Long requestId;
    @Schema(description = "알림 시각")
    private LocalDateTime createdAt;
    @Schema(description = "현장 pk")
    private Long siteId;
    @Schema(description = "품목명")
    private String product;
    @Schema(description = "요청 상태(지급요청, 구매요청 status값 참조)")
    private String status;
    @Schema(description = "읽음 여부 (0: 미읽음, 1: 읽음)")
    private Integer isRead;
}
