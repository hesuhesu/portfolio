package com.material.material.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UpdateMaterialDataReq {
    @NotNull
    @Schema(description = "수정할 material pk", example = "1")
    Long materialId;
    @NotNull
    @Schema(description = "자재구분(1 : 주자재, 2 : 기초자재, 기타, 3: 소모자재, 기타)", example = "1")
    Long materialTypeId;
    @NotNull
    @Schema(description = "지급구분(1 : 지급, 2 : 미지급)", example = "1")
    Long supplyTypeId;
    @Schema(description = "카테고리1", example = "ELBOW")
    String category1;
    @Schema(description = "카테고리2", example = "{STS, SUS}, 304, BW, SR, SCH 10S")
    String category2;
    @Schema(description = "카테고리3", example = "400A")
    String category3;
    @Schema(description = "품명", example = "STS 관이음쇠 (엘보)")
    String productName;
    @Schema(description = "재질, 규격", example = "STS304 ERW,BW,SCH10S,SR")
    String spec;
    @Schema(description = "스펙1", example = "스펙1")
    String spec1;
    @Schema(description = "스펙2", example = "스펙2")
    String spec2;
    @Schema(description = "스펙3", example = "스펙3")
    String spec3;
    @Schema(description = "사이즈",  example = "25A")
    String size;
    @Schema(description = "단위", example = "EA")
    String unit;
    @Schema(description = "단가", example = "5000")
    String unitPrice;
    @Schema(description = "초기수량", example = "500")
    int initialQty;
    @Schema(description = "거래처", example = "거래처1, 거래처2")
    String vendors;

    @Schema(hidden = true)
    String category1Norm;
    @Schema(hidden = true)
    String category2Norm;
    @Schema(hidden = true)
    String category3Norm;
    @Schema(hidden = true)
    String productNorm;
    @Schema(hidden = true)
    byte[] categoryHash;
    @Schema(hidden = true)
    String product;
}
