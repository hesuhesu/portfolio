package com.hanahearing.product.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@ToString
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "상품 분류 트리(상품 분류 화면)")
public class ProductTreeResponse {

    @Schema(hidden = true)
    private String key;
    @Schema(hidden = true)
    private String parentKey;

    @Schema(description = "상품 종류 ID")
    private Long parentId;
    @Schema(description = "상품 종류명", example = "보청기, 배터리, 악세서리, 관리용품")
    private String parentName;

    @Schema(description = "제조사 ID")
    private Long id;
    @Schema(description = "제조사명")
    private String name;
    @Schema(description = "화면용 제조사명")
    private String displayName;

    @Schema(description = "자식 노드")
    private List<ProductTreeResponse> children = new ArrayList<>(); // 자식 노드
}
