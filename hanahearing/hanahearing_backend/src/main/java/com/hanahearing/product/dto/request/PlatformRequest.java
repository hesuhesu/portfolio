package com.hanahearing.product.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "플랫폼 등록/수정 request")
public class PlatformRequest {

	@Schema(description = "제조사 ID(상위 분류)")
	@NotNull(message = "제조사 ID는 필수입니다.")
	@Positive(message = "제조사 ID는 0보다 커야 합니다.")
	private Integer manufacturerId;
	@Schema(description = "플랫폼명(분류명)")
	@NotNull(message = "플랫폼명은 필수입니다.")
	private String platformName;
	@Schema(description = "분류 코드(상품 분류 화면에서 입력)")
	private String categoryCode;
	@Schema(description = "보조금 여부")
	private Boolean canSubsidy;

}
