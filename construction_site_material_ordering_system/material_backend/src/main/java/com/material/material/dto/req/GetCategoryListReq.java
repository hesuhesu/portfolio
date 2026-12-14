package com.material.material.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetCategoryListReq {
    @Schema(description = "선택한 카테고리1")
    private String category1;
    @Schema(description = "선택한 카테고리2")
    private String category2;
    @Schema(description = "검색할 카테고리 분류 / 1이면 카테고리1, 2이면 카테고리2, 3이면 카테고리3")
    private Long categoryNumber;
}
