package com.ctl.common.entity;

import com.ctl.common.entity.enums.MemberRoleType;
import com.ctl.common.entity.enums.MemberStatusType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Schema(description = "멤버 테이블")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Member {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "로그인 아이디(최대 20글자)")
    private String loginId;

    @Schema(description = "비밀번호")
    private String password;

    @Schema(description = "인증번호")
    private String authCode;

    @Schema(description = "생성일")
    private LocalDateTime createdAt;

    @Schema(description = "수정일")
    private LocalDateTime updatedAt;

    @Schema(description = "member_info 외래키")
    private Long memberInfoId;

    @Schema(description = "권한 (1이면 사용자, 2이면 통합관리자)")
    private MemberRoleType role;

    @Schema(description = "식별자 (uuid)")
    private String identifyKey;

    @Schema(description = "상태(1이면 활성, 2이면 유휴 3이면 잠김)")
    private MemberStatusType status;

    @Schema(description = "최근 접속 일시")
    private LocalDateTime lastLoginTime;
}
