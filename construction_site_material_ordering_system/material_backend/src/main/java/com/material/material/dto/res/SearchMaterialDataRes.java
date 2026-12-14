package com.material.material.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SearchMaterialDataRes {
    @Schema(description = "자재 데이터 pk")
    private Long materialId;
    @Schema(description = "자재구분")
    private String typeName;
    @Schema(description = "지급구분")
    private String supplyName;
    @Schema(description = "품명")
    private String productName;
    @Schema(description = "카테고리1")
    private String category1;
    @Schema(description = "카테고리2")
    private String category2;
    @Schema(description = "카테고리3")
    private String category3;
    @Schema(description = "품목")
    private String product;
    @Schema(description = "규격")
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
    @Schema(description = "단가")
    private String unitPrice;
    @Schema(description = "거래처")
    private String vendors;
}
