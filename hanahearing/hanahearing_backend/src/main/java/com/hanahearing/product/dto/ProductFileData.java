package com.hanahearing.product.dto;

import com.hanahearing.domain.CommonFiles;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductFileData extends CommonFiles {
    @Schema(description = "파일 타입", example = "썸네일-thumbnail/메뉴얼-manual/실행파일-exe/등록필증-cert")
    private String fileType;
    @Schema(description = "내용")
    private String description;
    @Schema(description = "등록일자")
    private String createdAt;
}