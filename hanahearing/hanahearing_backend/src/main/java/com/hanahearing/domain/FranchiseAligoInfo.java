package com.hanahearing.domain;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class FranchiseAligoInfo {

	@Schema(description = "프랜차이즈 바로빌 ID")
	private Long franchiseAligoInfoId;

	@Schema(description = "프랜차이즈 ID")
	private Long franchiseId;

	private String aligoId;

	private String aligoKey;

	private String kakaoKey;

}
