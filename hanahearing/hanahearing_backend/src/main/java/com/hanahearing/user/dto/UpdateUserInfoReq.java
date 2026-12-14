package com.hanahearing.user.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

@Data

public class UpdateUserInfoReq {

	@Schema(description = "유저 id")
	private int userId;

	@Schema(description = "사용자명", example = "테스터")
	@NotEmpty(message = "이름을 입력해주세요")
	private String name;

	@Schema(description = "휴대전화")
	private String mobilePhone;

	@Schema(description = "이메일")
	private String email;

}
