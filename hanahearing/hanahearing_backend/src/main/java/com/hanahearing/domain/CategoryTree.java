package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Builder
@Data
public class CategoryTree {
    @Schema(description = "카테고리 트리 ID")
    private Long categoryTreeId;

    @Schema(description = "상품 카테고리 ID")
    private Integer productCategoryId;

    @Schema(description = "제조사 ID")
    private Integer manufacturerId;

    @Schema(description = "플랫폼 ID")
    private Integer platformId;

    @Schema(description = "보청기 타입 ID")
    private Long hearingAidTypeId;

    @Schema(description = "보청기 출력 ID")
    private Long hearingAidOutputId;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "삭제 여부")
    private Boolean isDeleted;

    @Schema(description = "삭제 일시")
    private LocalDateTime deletedAt;
}