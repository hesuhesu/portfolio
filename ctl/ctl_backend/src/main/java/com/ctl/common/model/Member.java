package com.ctl.common.model;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "password")
public class Member {

    private Long id;
    private String loginId;
    private String password;
    private String authCode;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Long memberInfoId;
    private MemberRole role;
    private String identifyKey;
    private MemberStatus status;
    private LocalDateTime lastLoginTime;
    /** member_info.name — 로그인 조회 시 JOIN */
    private String name;
    /** member_info.email — 비밀번호 재설정 등 JOIN */
    private String email;
}
