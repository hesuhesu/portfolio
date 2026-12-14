package com.material.material.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PreprocessingSearchMaterialData {
    @Schema(description = "품목 명")
    private String productName;
    @Schema(description = "카테고리1")
    private List<String> category1;
    @Schema(description = "카테고리2")
    private List<String> category2;
    @Schema(description = "카테고리3")
    private List<String> category3;
}
