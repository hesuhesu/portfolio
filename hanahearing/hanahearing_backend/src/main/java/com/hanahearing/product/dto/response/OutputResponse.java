package com.hanahearing.product.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "보청기 출력 정보 response(select box)")
public class OutputResponse {

	@Schema(description = "출력값 ID")
	private String hearingAidOutputId;
	@Schema(description = "출력값")
	private String hearingAidOutput;
	private boolean deleteFlag;

}
