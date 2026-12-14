package com.hanahearing.product.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductFileRequest {
    @Schema(description = "상품 ID")
    private Long productId;
    @Schema(description = "파일 타입 : 썸네일-thumbnail/메뉴얼-manual/실행파일-exe/등록필증-cert")
    private String fileType;
    @Schema(description = "원본 파일명")
    private String fileOrgname;
    @Schema(description = "내용")
    private String description;
    @Schema(description = "파일")
    private MultipartFile file;
}