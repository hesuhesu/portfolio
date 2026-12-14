package com.material.material.dto;

import io.swagger.v3.oas.annotations.Hidden;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class InsertNewMaterialData {
    @Hidden
    private Long materialId;
    private String category1;
    private String category2;
    private String category3;
    @Builder.Default
    private String productName = "신규 자재 DATA";
    private String unit;
    private String product;
    private String category1Norm;
    private String category2Norm;
    private String category3Norm;
    private String productNorm;
    private byte[] categoryHash;
}
