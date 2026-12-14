package com.hanahearing.franchise.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

import java.util.List;

@Data
public class CreateHqUserReq {

	@Schema(description = "사용자 로그인 ID", example = "test12345_1")
	@NotEmpty(message = "로그인 ID가 필요합니다.")
	private String loginId;

	@Schema(description = "사용자명", example = "테스터")
	@NotEmpty(message = "이름을 입력해주세요")
	private String name;

	@Schema(description = "패스워드, 영문/숫자/특수문자 중에 2가지 이상 포함하여 8~16자리로 넣어야 성공", example = "abcd1234")
	@NotEmpty(message = "패스워드를 입력해주세요")
	private String password;

	@Schema(description = "휴대폰 번호", example = "010-1111-1111")
	private String mobilePhone;

	@Schema(description = "email", example = "test@naver.com")
	private String email;

	@Schema(description = "사용자 타입 1=본부용, 3=가맹점용, 4=제조사용")
	private String role;


	@Schema(description = "가맹점 id (본부 =  9999 고정)")
	private Integer franchiseId;

	@Schema(description = "제조사 ID 목록 (role=4인 경우 필수)")
	private List<Integer> manufacturerIds;

}
