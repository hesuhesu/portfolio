package com.hanahearing.product.dto.request;

import com.hanahearing.product.dto.ProductTreeManufacturerLogoFileData;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "제조사 등록/수정 request")
public class ManufacturerRequest {

	@NotNull(message = "제조사명은 필수입니다.")
	@Schema(description = "제조사명(분류명)")
	private String manufacturerName;

	@Schema(description = "분류 코드(상품 분류 화면에서 입력)")
	private String categoryCode;

	@Schema(description = "기존 로고 파일 정보, 이 정보가 null이거나 새 파일이 있으면 기존 로고 파일 삭제")
	private ProductTreeManufacturerLogoFileData logoFile;
}
