package com.material.purchase.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetPurchaseRequestDataExcelRes {
    @Schema(description = "구매 요청 pk")
    private Long purchaseId;
    @Schema(description = "자재구분")
    private String typeName;
    @Schema(description = "지급구분")
    private String supplyName;
    @Schema(description = "요청일자")
    private String requestDate;
    @Schema(description = "최근이력")
    private String lastHistoryDate;
    @Schema(description = "카테고리1")
    private String category1;
    @Schema(description = "카테고리2")
    private String category2;
    @Schema(description = "카테고리3")
    private String category3;
    @Schema(description = "품목")
    private String product;
    @Schema(description = "품명")
    private String productName;
    @Schema(description = "재질, 규격")
    private String spec;
    @Schema(description = "스펙1")
    private String specDetail1;
    @Schema(description = "스펙2")
    private String specDetail2;
    @Schema(description = "스펙3")
    private String specDetail3;
    @Schema(description = "사이즈")
    private String size;
    @Schema(description = "단위")
    private String unit;
    @Schema(description = "수량")
    private Long quantity;
    @Schema(description = "단가")
    private String unitPrice;
    @Schema(description = "거래처")
    private String vendors;
    @Schema(description = "요청자")
    private String requester;
    @Schema(description = "처리자")
    private String manager;
    @Schema(description = "상태")
    private String status;
    private Long siteId;
}
