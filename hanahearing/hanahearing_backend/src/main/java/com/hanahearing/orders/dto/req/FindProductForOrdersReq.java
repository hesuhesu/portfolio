package com.hanahearing.orders.dto.req;

import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class FindProductForOrdersReq extends PaginationReq {
    @Schema(description = "보청기 종류 Id", example = "0")
    @NotNull(message = "aidCategoryId는 null이 될 수 없습니다.")
    private Integer productCategoryId;

    @Schema(description = "제조사 종류 Id", example = "0")
    @NotNull(message = "manufacturerId는 null이 될 수 없습니다.")
    private Integer manufacturerId;

    @Schema(description = "브랜드 종류 Id", example = " ")
    @NotNull(message = "platformName은 null이 될 수 없습니다.")
    private String platformName;

    @Schema(description = "타입 종류 Id", example = " ")
    @NotNull(message = "hearingAidType은 null이 될 수 없습니다.")
    private String hearingAidType;

    @Schema(description = "출력 종류 Id", example = " ")
    @NotNull(message = "hearingAidOutput은 null이 될 수 없습니다.")
    private String hearingAidOutput;

    @Schema(description = "프로모션 여부", example = "false")
    @NotNull(message = "프로모션 여부는 null이 될 수 없습니다.")
    private Boolean isPromotion;

    @Schema(description = "보조기기여부", example = "false")
    private Boolean isSubsidy;

    @Schema(description = "상품명 like 검색", example = " ")
    @NotNull(message = "null이 될 수 없습니다. keyword에 빈 문자열이라도 필요합니다.")
    private String keyword;

    @Schema(description = "보청기 구분 (CH=충전형, BA=배터리형)")
    private String chargingType;

    @Schema(description = "true면 주문이 필요한 상품만 조회. 주문등록 상품추가에서만 켠다. null이면 필터 없음")
    private Boolean onlyOrderRequired;

    private Integer franchiseId;
}
