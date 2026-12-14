package com.hanahearing.customer.dto;

import com.hanahearing.domain.UserFranchise;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.Data;


@Data
public class ChargeRes {



		@Schema(description = "유저 id")
		private int userId;

		@Schema(description = "로그인 id")
		private String loginId;

		@Schema(description = "이름")
		private String name;

		@Schema(description = "휴대전화")
		private String mobilePhone;


		@Schema(description = "사용자 타입")
		private String role;

	@Schema(description = "사용자 타입 명")
	private String roleName;


		@Schema(description = "유저 가맹점 목록")
		List<UserFranchise> userFranchiseList;





}
