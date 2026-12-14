package com.healingsam.angeljournal.owner.adminsettings.user.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Admin1004BangUserUpdateReq {

    @Schema(description = "새 비밀번호 (null 이 아니면 수정)")
    private String password;

    @Schema(description = "이메일")
    @Pattern(regexp = RegexPatterns.EMAIL_SIMPLE, message = "이메일 형식이 올바르지 않습니다.")
    @NotEmpty(message = "이메일을 입력해주세요.")
    private String email;
}
