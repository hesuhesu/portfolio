package com.material.material.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 자재 카테고리 원문·정규화·해시 메타 (업로드·backfill·중복검사 공통)
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MaterialCategoryMeta {
    private String category1;
    private String category2;
    private String category3;
    private String category1Norm;
    private String category2Norm;
    private String category3Norm;
    private String productNorm;
    /** site_id + 원문 cat1~3 SHA-256 */
    private byte[] categoryHash;
    /** legacy product 컬럼 (정규화 pipe) */
    private String product;
}
