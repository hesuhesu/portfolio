package com.ctl.member.dto.res;

import com.ctl.common.model.MemberStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MemberDetailRes {

    @Schema(description = "회원 PK")
    private Long id;

    @Schema(description = "회원 UUID")
    private String identifyKey;

    @Schema(description = "이름")
    private String name;

    @Schema(description = "로그인 아이디")
    private String loginId;

    @Schema(description = "직책명")
    private String position;

    @Schema(description = "회원 상태 (ACTIVE, IDLE, LOCKED)")
    private MemberStatus status;

    @Schema(description = "부서명")
    private String department;

    @Schema(description = "이메일")
    private String email;

    @Schema(description = "전화번호")
    private String phone;

    @Schema(description = "입사일")
    private LocalDate joinDate;

    @Schema(description = "최근 접속 일시")
    private LocalDateTime lastLoginTime;

    @Schema(description = "시스템 역할 코드 (1: 일반 사용자, 2: 관리자)")
    private String role;

    @Schema(description = "메뉴별 권한 목록")
    private List<MemberMenuPermissionRes> menuPermissions;
}
