package com.healingsam.angeljournal.user.auth.dto.req;

import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SignInReq {

    @Schema(description = "로그인 id")
    @NotBlank(message = "로그인 아이디를 입력해주세요.")
    private String id;

    @Schema(description = "로그인 비밀번호")
    @NotBlank(message = "로그인 비밀번호를 입력해주세요.")
    private String password;

    @Schema(description = "로그인 로그 기록 여부")
    @NotNull
    private YN logYn;
}
