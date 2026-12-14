package com.ctl.member.dto.req;

import com.ctl.common.validation.MemberEmail;
import com.ctl.common.validation.MemberName;
import com.ctl.common.validation.MemberPassword;
import com.ctl.common.validation.MemberPhone;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MyUpdateReq {

    @NotBlank(message = "이름은 필수입니다.")
    @MemberName
    @Schema(description = "이름")
    private String name;

    @NotNull(message = "직책은 필수입니다.")
    @Schema(description = "직책 ID")
    private Long positionId;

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

    @MemberPassword
    @Schema(description = "변경할 비밀번호 (미입력 시 변경하지 않음)")
    private String password;
}
