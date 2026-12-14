package com.ctl.member.dto.req;

import com.ctl.common.model.MemberStatus;
import com.ctl.common.validation.MemberEmail;
import com.ctl.common.validation.MemberLoginId;
import com.ctl.common.validation.MemberName;
import com.ctl.common.validation.MemberPhone;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.util.List;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MemberUpdateReq {

    @NotNull(message = "회원 PK는 필수입니다.")
    @Schema(description = "회원 PK")
    private Long id;

    @NotBlank(message = "회원 UUID는 필수입니다.")
    @Schema(description = "회원 UUID")
    private String identifyKey;

    @NotBlank(message = "이름은 필수입니다.")
    @MemberName
    @Schema(description = "이름")
    private String name;

    @NotBlank(message = "아이디는 필수입니다.")
    @MemberLoginId
    @Schema(description = "로그인 아이디")
    private String loginId;

    @NotNull(message = "직책은 필수입니다.")
    @Schema(description = "직책 ID")
    private Long positionId;

    @NotNull(message = "회원 상태는 필수입니다.")
    @Schema(description = "회원 상태 (ACTIVE, IDLE, LOCKED)")
    private MemberStatus status;

    @NotNull(message = "부서는 필수입니다.")
    @Schema(description = "부서 ID")
    private Long departmentId;

    @NotBlank(message = "이메일은 필수입니다.")
    @MemberEmail
    @Schema(description = "이메일")
    private String email;

    @MemberPhone
    @Schema(description = "전화번호", example = "010-1234-5678")
    private String phone;

    @Schema(description = "입사일")
    private LocalDate joinDate;

    @Valid
    @Schema(description = "메뉴별 권한 목록")
    private List<MemberMenuPermissionReq> menuPermissions;
}
