package com.hanahearing.product.dto.response;

import com.hanahearing.product.dto.ProductTreeManufacturerLogoFileData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "제조사 정보 상세 response(상품 분류 화면)")
public class ManufacturerDetailResponse {

	@Schema(description = "상품 종류 ID")
	private String productCategoryId;
	@Schema(description = "상품 종류명")
	private String productCategoryName;
	@Schema(description = "제조사ID")
	private Long manufacturerId;
	@Schema(description = "제조사명")
	private String manufacturerName;

	@Schema(description = "분류명")
	private String categoryName;
	@Schema(description = "분류 코드(상품 분류 화면용)")
	private String categoryCode;
	@Schema(description = "상위 분류 Id(상품 분류 화면용)")
	private String parentCategoryId;
	@Schema(description = "상위 분류명(상품 분류 화면용)")
	private String parentCategoryName;
	@Schema(description = "생성일")
	private LocalDate createdAt;
	@Schema(description = "수정일")
	private LocalDate updatedAt;

	@Schema(description = "로고 파일 정보")
	private ProductTreeManufacturerLogoFileData logoFile;
}
