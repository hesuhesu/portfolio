package com.material.material.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SearchMaterialDataCategoryReq {
    @Schema(description = "검색어")
    private String keyword;
    @Schema(description = "카테고리 검색(인덱스, 카테고리1 셀렉트 박스면 1, 카테고리2 셀렉트 박스면 2, 카테고리3 셀렉트 박스면 3)")
    private Long categoryIndex;
    @Schema(description = "카테고리1")
    private String category1;
    @Schema(description = "카테고리2")
    private String category2;
    @Schema(description = "검색실패 리스트에 추가할건지 여부")
    private Boolean searchFail = false;
}
