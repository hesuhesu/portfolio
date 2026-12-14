package com.healingsam.angeljournal.user.auth.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class G5MemberVerifyReq {

    @Schema(description = "천사방 아이디")
    @NotBlank(message = "천사방 아이디를 입력해주세요.")
    private String id;

    @Schema(description = "천사방 비밉번호")
    @NotBlank(message = "천사방 비밀번호를 입력해주세요.")
    private String password;
}
