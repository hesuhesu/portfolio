package com.material.material.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import com.material.common.parser.CategorySnapshotHelper;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RequestMaterialListReq implements CategorySnapshotHelper.CategorySnapshotTarget {
    @Hidden
    private Long requestId;

    @Schema(description = "현장 pk")
    private Long siteId;

    @Schema(description = "자재 pk(신규면 null로)")
    private Long materialId;

    @Schema(description = "카테고리1")
    private String category1;

    @Schema(description = "카테고리2")
    private String category2;

    @Schema(description = "카테고리3")
    private String category3;

    @Schema(description = "카테고리1 원문 스냅샷")
    private String category1Raw;

    @Schema(description = "카테고리2 원문 스냅샷")
    private String category2Raw;

    @Schema(description = "카테고리3 원문 스냅샷")
    private String category3Raw;

    @Schema(description = "카테고리1 폼 norm")
    private String formCategory1;

    @Schema(description = "카테고리2 폼 norm")
    private String formCategory2;

    @Schema(description = "카테고리3 폼 norm")
    private String formCategory3;

    @Schema(description = "품명")
    private String productName;

    @Schema(description = "요청팀")
    private String requestTeam;

    @NotNull
    @Schema(description = "요청 수량")
    private Long quantity;

    @Schema(description = "단위")
    private String unit;

    @Schema(description = "기타메모")
    private String description;
}
