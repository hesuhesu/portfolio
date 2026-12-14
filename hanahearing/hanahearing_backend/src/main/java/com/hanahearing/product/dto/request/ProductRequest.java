package com.hanahearing.product.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "상품 등록/수정 request")
public class ProductRequest {

	@Schema(description = "상품 분류 ID", example = "보청기-1, 배터리-2, 악세서리-3, 관리용품-4, 이어몰드-5, 오픈형-6")
	@NotNull(message = "상품 종류 ID는 필수입니다.")
	@Min(value = 1, message = "상품 종류 ID는 필수입니다.")
	private Integer categoryId;
	@Schema(description = "제조사 ID")
	@NotNull(message = "제조사 ID는 필수입니다.")
	@Min(value = 1, message = "제조사 ID는 필수입니다.")
	private int manufacturerId;
	@Schema(description = "플랫폼 ID")
	@NotNull(message = "플랫폼 ID는 필수입니다.")
	@Min(value = 1, message = "플랫폼 ID는 필수입니다.")
	private int platformId;
	@Schema(description = "상품명")
	@NotNull(message = "상품명은 필수입니다.")
	private String productName;
	private String productNameKor;
	@Schema(description = "상품 코드")
	private String productCode;
	/*    @Schema(description = "마진율")
			private double marginRate;
			@Schema(description = "마진액")
			private Long marginAmount;*/
	@Schema(description = "자사 상품 여부", example = "true/false")
	private Boolean ownBrand;
	@Schema(description = "과세/영세", example = "T/Z")
	private String taxType;
	@Schema(description = "비고")
	private String remarks;
	@Schema(description = "반품가능 개월 수")
	@Min(value = 0, message = "반품가능 개월 수는 0 이상이어야 합니다.")
	private Integer returnableMonths;
	@Schema(description = "판매 상태(판매중/단종)", example = "true/false")
	private Boolean available;
	@Schema(description = "프로모션 여부", example = "true/false")
	private Boolean promotion;
	@Schema(description = "H본부가")
	@NotNull(message = "H본부가는 필수입니다.")
	private Long hqPrice;
	@Schema(description = "G지점가")
	@NotNull(message = "G지점가는 필수입니다.")
	private Long franchisePrice;
	@Schema(description = "S지점가")
	@NotNull(message = "S지점가는 필수입니다.")
	private Long newFranchisePrice;
	@Schema(description = "SP1지점가")
	@NotNull(message = "SP1지점가는 필수입니다.")
	private Long specialPrice1;
	@Schema(description = "SP2지점가")
	@NotNull(message = "SP2지점가는 필수입니다.")
	private Long specialPrice2;
	@Schema(description = "PH지점가")
	@NotNull(message = "PH지점가는 필수입니다.")
	private Long phPrice;
	@Schema(description = "프로모션가")
	@NotNull(message = "프로모션가는 필수입니다.")
	private Long promotionPrice;
	@Schema(description = "프로모션 적용 시작일(포함). NULL이면 시작 제한 없음")
	private LocalDate promotionStartDate;
	@Schema(description = "프로모션 적용 종료일(포함). NULL이면 종료 제한 없음")
	private LocalDate promotionEndDate;
	@Schema(description = "제조사 프로모션 여부", example = "true/false")
	private Boolean manufacturerPromotion;
	@Schema(description = "제조사 프로모션가")
	@NotNull(message = "제조사 프로모션가는 필수입니다.")
	private Long manufacturerPromotionPrice;
	@Schema(description = "제조사 프로모션 적용 시작일(포함). NULL이면 시작 제한 없음")
	private LocalDate manufacturerPromotionStartDate;
	@Schema(description = "제조사 프로모션 적용 종료일(포함). NULL이면 종료 제한 없음")
	private LocalDate manufacturerPromotionEndDate;
	@Schema(description = "지원금 여부")
	private Boolean canSubsidy;
	@Schema(description = "표준코드")
	private String stdCode;
	@Schema(description = "주문 필요 여부. true=필요, false=불필요. 미입력은 필요로 저장")
	private Boolean orderRequired;

	// 상세 정보
	@Schema(description = "상품 표준명")
	private String standardName;
	@Schema(description = "상품 단위")
	private String productUnit;
	@Schema(description = "형태", example = "BTE/RIC 등등")
	private String hearingAidType;
	@Schema(description = "종류", example = "귓속형/귀걸이형")
	private String hearingAidTypeKor;
	@Schema(description = "배터리")
	private String battery;
	@Schema(description = "충전 타입", example = "BA - 배터리형 / CH - 충전형")
	private String chargingType;
	@Schema(description = "출력")
	private String hearingAidOutput;
	@Schema(description = "보증 기간")
	private Integer warrantyPeriod;
	@Schema(description = "상품 설명")
	private String description;
	@Schema(description = "상세 스펙")
	private String spec;
	@Schema(description = "파일 메타데이터")
	private List<FileMetaDataRequest> fileMetaJson;
	@Schema(description = "검색 추가키워드")
	private String alias;

	/**
	 * 기간 둘 다 비우면 상시 적용, 시작만·종료만 지정 가능, 둘 다 지정 시 시작≤종료.
	 * (프로모션 여부와 무관 — 값이 있으면 역전 금지)
	 */
	@AssertTrue(message = "프로모션 적용기간에서 시작일은 종료일보다 늦을 수 없습니다.")
	public boolean isPromotionPeriodConsistent() {
		if (promotionStartDate == null || promotionEndDate == null) {
			return true;
		}
		return !promotionStartDate.isAfter(promotionEndDate);
	}

	/** 제조사 프로모션 기간: 둘 다 지정 시 시작≤종료 (제조사 프로모션 여부와 무관) */
	@AssertTrue(message = "제조사 프로모션 적용기간에서 시작일은 종료일보다 늦을 수 없습니다.")
	public boolean isManufacturerPromotionPeriodConsistent() {
		if (manufacturerPromotionStartDate == null || manufacturerPromotionEndDate == null) {
			return true;
		}
		return !manufacturerPromotionStartDate.isAfter(manufacturerPromotionEndDate);
	}
}
