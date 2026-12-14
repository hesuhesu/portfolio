package com.hanahearing.domain;


import com.hanahearing.product.dto.response.ProductDetailResponse;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;

@Data
public class CustomerHearingAid {

	@Schema(description = "고객 보청기 ID")
	private Long customerHearingAidId;

	@Schema(description = "제품 ID")
	private Long productId;

	@Schema(description = "고객 ID")
	private Long customerId;

	@Schema(description = "시리얼 번호")
	private String serialNumber;

	@Schema(description = "착용 방향 (Lt / Rt)")
	private String side;

	@Schema(description = "비고")
	private String remarks;

	@Schema(description = "사용 중 여부")
	private Boolean useFlag;

	@Schema(description = "보조금 가능 여부")
	private Boolean canSubsidy;

	@Schema(description = "판매 ID")
	private Long saleDetailId;

	@Schema(description = "상품 정보", hidden = true)
	private ProductDetailResponse productDetailData;

	@Schema(description = "삭제 여부")
	private Boolean deleteFlag;

	@Schema(description = "상품 풀네임", hidden = true)
	private String fullname;


	@Schema(description = "판매 금액", hidden = true)
	private String salePrice;

	@Schema(description = "판매일", hidden = true)
	private LocalDate saleDate;

	@Schema(description = "보증일", hidden = true)
	private Integer warrantyPeriod;

	@Schema(description = "체험 ID(체험착용 보청기일 경우)")
	private Long experienceId;

	@Schema(description = "체험 상세 ID(T 보청기 목록 행 식별용)")
	private Long experienceDetailId;

}
