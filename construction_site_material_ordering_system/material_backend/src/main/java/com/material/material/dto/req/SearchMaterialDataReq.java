package com.material.material.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SearchMaterialDataReq {
    @Schema(description = "품목 검색어")
    private String productName;
    @Schema(description = "검색 키워드")
    private String keyword;
    @Schema(description = "카테고리1")
    private String category1;
    @Schema(description = "카테고리2")
    private String category2;
    @Schema(description = "카테고리3")
    private String category3;
    @Schema(description = "검색어 실패 포함 여부")
    private Boolean searchFail = false;
}
