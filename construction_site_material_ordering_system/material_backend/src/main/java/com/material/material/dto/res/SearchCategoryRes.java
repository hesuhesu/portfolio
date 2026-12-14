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
public class SearchCategoryRes {
    @Schema(description = "카테고리 (정규화 표시값)")
    private String category;
    @Schema(description = "총 수량[정렬 확인 용]")
    private Long totalInitialQty;
}
