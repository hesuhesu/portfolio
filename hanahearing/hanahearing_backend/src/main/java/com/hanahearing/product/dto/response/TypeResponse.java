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
@Schema(description = "보청기 타입 정보 response(select box)")
public class TypeResponse {

	private String hearingAidTypeId;
	@Schema(description = "타입값")
	private String hearingAidType;
	private boolean deleteFlag;

}
