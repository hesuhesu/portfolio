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
@Schema(description = "플랫폼 정보 response(select box)")
public class PlatformResponse {

	@Schema(description = "플랫폼ID")
	private Long platformId;
	@Schema(description = "플랫폼명")
	private String platformName;
	@Schema(description = "보조금 여부")
	private Boolean canSubsidy;
	private boolean deleteFlag;

}
