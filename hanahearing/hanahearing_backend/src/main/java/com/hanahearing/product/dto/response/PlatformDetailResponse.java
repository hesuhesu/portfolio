package com.hanahearing.product.dto.response;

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
@Schema(description = "플랫폼 정보 상세 response(상품 분류 화면)")
public class PlatformDetailResponse {

	@Schema(description = "제조사 ID")
	private String manufacturerId;
	@Schema(description = "제조사명")
	private String manufacturerName;
	@Schema(description = "플랫폼ID")
	private Long platformId;
	@Schema(description = "플랫폼명")
	private String platformName;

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
	@Schema(description = "보조금 여부")
	private Boolean canSubsidy;

}
