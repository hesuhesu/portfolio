package com.hanahearing.inventory.controller.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "재고 조회 필터 요청")
public class FindInventoryFilteredReq {

    @Schema(description = "가맹점 ID", required = true)
    private Integer franchiseId;

    @Schema(description = "제조사 ID")
    private Integer manufacturerId;

    @Schema(description = "재고 유형")
    private String inventoryType;

    @Schema(description = "판매 상태 코드 (InventoryStatusSaleEnum)")
    private String inventoryStatusSale;

    @Schema(description = "상품명")
    private String productName;

    @Schema(description = "페이지 번호", example = "1")
    private Integer page;

    @Schema(description = "페이지 크기", example = "10")
    private Integer size;

    @Schema(description = "판매 - 재고 선택에서 사용하는 파라미터, 타입 ID")
    private String typeId;

    @Schema(description = "판매 - 재고 선택에서 사용하는 파라미터, 상담/체험/대여 제외 여부")
    private boolean isOnlyNormal;

    @Schema(description = "상품 목록 - 재고 관리에서 사용하는 파라미터, 입고 완료된 항목만 표시 여부")
    private boolean oic;

    @Schema(description = "상품 목록 - 재고 관리에서 사용하는 파라미터, 판매 대기, 반품 대기 항목도 표시 여부")
    private boolean ip;

    @Schema(description = "보청기 구분 (CH=충전형, BA=배터리형)")
    private String chargingType;

    @Schema(description = "정렬 컬럼 키(FE camelCase)")
    private String sortBy;

    @Schema(description = "정렬 방향", example = "asc")
    private String sortDir;

    public int getSafePage() {
        return (page == null || page <= 0) ? 1 : page;
    }

    public int getSafeSize() {
        return (size == null || size <= 0) ? 10 : size;
    }

    public int getOffset() {
        return (getSafePage() - 1) * getSafeSize();
    }

    // 쿼리파라미터 바인딩 호환 (프론트에서 isOnlyNormal / isOnlyIncomingComplete로 보내는 케이스 수용)
    public void setIsOnlyNormal(boolean isOnlyNormal) {
        this.isOnlyNormal = isOnlyNormal;
    }

    public void setIsOnlyIncomingComplete(boolean isOnlyIncomingComplete) {
        this.oic = isOnlyIncomingComplete;
    }
}
