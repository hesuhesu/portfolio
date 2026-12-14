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
@Schema(description = "제조사 정보 response(select box)")
public class ManufacturerResponse {

	@Schema(description = "상품 종류 ID")
	private String manufacturerId;
	@Schema(description = "상품 종류명")
	private String manufacturerName;
	private boolean deleteFlag;

}
