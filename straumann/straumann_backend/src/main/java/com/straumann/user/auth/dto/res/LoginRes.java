package com.straumann.user.auth.dto.res;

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
public class LoginRes {
    @Schema(description = "유저 uid")
    private String uid;

    @Schema(description = "패스워드")
    private String password;

    @Schema(description = "엑세스 토큰")
    private String accessToken;

    @Schema(description = "초기 비밀번호 설정 여부")
    private Boolean isPasswordInitialized;

    @Schema(description = "권한(1:통합관리자, 2:영업팀원, 3:고객, 4:영업팀장, 5:영업관리)")
    private String role;

    @Schema(description = "이메일 인증 시각[초기 등록용]")
    private LocalDateTime authCodeIssuedTime;

    @Schema(description = "이메일 인증 시각[비밀번호 재설정 용]")
    private LocalDateTime passwordCodeIssuedTime;

    @Schema(description = "이름")
    private String name;

    @Schema(description = "연락처")
    private String contact;

    @Schema(description = "이메일")
    private String uemail;
}
