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
public class LoginReq {

    @Schema(description = "로그인 id")
    @NotBlank(message = "로그인 아이디를 입력해주세요.")
    private String uid;
    
    

}
