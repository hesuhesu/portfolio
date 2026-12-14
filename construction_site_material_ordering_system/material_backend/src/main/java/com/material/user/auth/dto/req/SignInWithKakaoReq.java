package com.material.user.auth.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SignInWithKakaoReq {
	
	@Schema(description = "카카오톡 인증 시 받아오는 인가코드")
    @NotBlank(message = "인가 코드는 필수입니다.")
    private String authorizationCode;
}
