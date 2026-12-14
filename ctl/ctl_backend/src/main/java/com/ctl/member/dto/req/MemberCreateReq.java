package com.ctl.member.dto.req;

import com.ctl.common.validation.MemberEmail;
import com.ctl.common.validation.MemberLoginId;
import com.ctl.common.validation.MemberName;
import com.ctl.common.validation.MemberPhone;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class MemberCreateReq {

    @NotBlank(message = "이름은 필수입니다.")
    @MemberName
    @Schema(description = "이름", example = "홍길동")
    private String name;

    @NotBlank(message = "아이디는 필수입니다.")
    @MemberLoginId
    @Schema(description = "로그인 아이디", example = "hong12")
    private String loginId;

    @NotNull(message = "직책은 필수입니다.")
    @Schema(description = "직책 ID", example = "1")
    private Long positionId;

    @NotNull(message = "부서는 필수입니다.")
    @Schema(description = "부서 ID", example = "1")
    private Long departmentId;

    @NotBlank(message = "이메일은 필수입니다.")
    @MemberEmail
    @Schema(description = "이메일", example = "hong@example.com")
    private String email;

    @MemberPhone
    @Schema(description = "전화번호", example = "010-1234-5678")
    private String phone;

    @Schema(description = "입사일", example = "2024-01-01")
    private LocalDate joinDate;
}
