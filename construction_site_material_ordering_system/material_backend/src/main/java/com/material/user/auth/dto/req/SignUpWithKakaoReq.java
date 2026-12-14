package com.material.user.auth.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SignUpWithKakaoReq {
		
	@Schema(description = "이름")
    private String uname;
	
	@Schema(description = "휴대폰번호")
	@Size(min = 10, max = 11, message = "휴대폰번호는 10~11자리여야 합니다.")
    private String uphone;
}
