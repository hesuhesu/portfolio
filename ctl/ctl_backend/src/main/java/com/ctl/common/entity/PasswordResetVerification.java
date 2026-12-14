package com.ctl.common.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "비밀번호 재설정 메일 발송·인증코드 기록")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PasswordResetVerification {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "member 외래키")
    private Long memberId;

    @Schema(description = "수신 이메일")
    private String recipientEmail;

    @Schema(description = "인증번호 BCrypt 해시")
    private String authCodeHash;

    @Schema(description = "인증번호 만료 시각")
    private LocalDateTime expiresAt;

    @Schema(description = "비밀번호 변경 완료 시각")
    private LocalDateTime usedAt;

    @Schema(description = "메일 발송(기록 생성) 시각")
    private LocalDateTime createdAt;
}
