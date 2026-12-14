package com.material.material.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UploadMaterialDataDto {
    private int typeId;
    private int supplyId;
    private String typeName;
    private String supplyName;
    private String category1;
    private String category2;
    private String category3;
    private String category1Norm;
    private String category2Norm;
    private String category3Norm;
    private String productNorm;
    private byte[] categoryHash;
    private String productName;
    private String product;
    private String spec;
    private String specDetail1;
    private String specDetail2;
    private String specDetail3;
    private String size;
    private String unit;
    private Integer initialQty;
    private Integer unitPrice;
    private String vendors;
    private Boolean isSuccess;
    /** DB에 이미 존재하는 품목(카테고리1·2·3 일치) 업데이트 시 material_id */
    private Long materialId;
    /** true면 기존 품목 정보 수정, false/null이면 신규 등록 */
    private Boolean isUpdate;
    /** 실패 시 결과지·API에 표시할 사유 */
    private String failReason;
}
