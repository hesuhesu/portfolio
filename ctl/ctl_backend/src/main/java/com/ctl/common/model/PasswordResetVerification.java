package com.ctl.common.model;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** 비밀번호 재설정 메일 발송·인증코드 기록 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PasswordResetVerification {

    private Long id;
    private Long memberId;
    private String recipientEmail;
    private String authCodeHash;
    private LocalDateTime expiresAt;
    /** 비밀번호 변경 완료 시각 (NULL이면 미사용) */
    private LocalDateTime usedAt;
    private LocalDateTime createdAt;
}
