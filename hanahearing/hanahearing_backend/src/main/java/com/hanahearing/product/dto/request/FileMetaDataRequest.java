package com.hanahearing.product.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Schema(description = "파일 메타데이터 요청")
public class FileMetaDataRequest {

    @Schema(description = "파일 key", example = "")
    @NotEmpty
    private String fileKey;

    @Schema(description = "파일 타입", example = "\"썸네일-thumbnail/메뉴얼-manual/실행파일-exe/등록필증-cert")
    @NotEmpty
    private String fileType;

    @Schema(description = "내용")
    private String description;
}
