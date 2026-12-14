package com.hanahearing.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 보조기기 급여청구 팩스 재전송 로그 (단순 재전송)
 * 적합차수 관리가 필요없는 재전송 케이스용
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FaxResendLog {
    
    private Long faxResendLogId;
    private Integer insuranceDocumentId;
    private Integer franchiseId;
    private String sendKey;
    private String fileKeys;
    private Integer fileCount;
    private String senderNumber;
    private String receiverNumber;
    private String status;
    private LocalDateTime transmittedAt;
    private LocalDateTime completedAt;
    private String errorMessage;
    private String createdBy;
    private LocalDateTime createdAt;
    
    // 상태 상수
    public static final String STATUS_SENDING = "SENDING";
    public static final String STATUS_COMPLETED = "COMPLETED";
    public static final String STATUS_FAILED = "FAILED";
}