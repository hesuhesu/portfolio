package com.healingsam.angeljournal.user.member.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MemberPasswordResetReq {

    @Schema(description = "초기화할 회원의 oid", example = "123")
    @NotNull(message = "회원 oid를 입력해주세요.")
    private Integer memberOid;

    @Schema(description = "새 비밀번호", example = "NewPass123!")
    @NotBlank(message = "새 비밀번호를 입력해주세요.")
    private String newPassword;
}
