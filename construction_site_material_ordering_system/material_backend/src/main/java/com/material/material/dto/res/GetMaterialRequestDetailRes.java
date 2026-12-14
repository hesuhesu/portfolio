package com.material.material.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetMaterialRequestDetailRes {
    @Schema(description = "자재pk")
    private Long materialId;
    @Schema(description = "요청일자")
    private String requestDate;
    @Schema(description = "최근이력")
    private String lastHistoryDate;
    @Schema(description = "상태")
    private String status;
    @Schema(description = "요청팀")
    private String requestTeam;
    @Schema(description = "요청자")
    private String requester;
    @Schema(description = "수량")
    private Long quantity;
    @Schema(description = "금액")
    private String price;
    @Schema(description = "단위")
    private String unit;
    @Schema(description = "카테고리1")
    private String category1;
    @Schema(description = "카테고리2")
    private String category2;
    @Schema(description = "카테고리3")
    private String category3;
    @Schema(description = "카테고리1 원문(스냅샷·레거시 fallback)")
    private String category1Raw;
    @Schema(description = "카테고리2 원문")
    private String category2Raw;
    @Schema(description = "카테고리3 원문")
    private String category3Raw;
    @Schema(description = "카테고리1 norm 표시")
    private String formCategory1;
    @Schema(description = "카테고리2 norm 표시")
    private String formCategory2;
    @Schema(description = "카테고리3 norm 표시")
    private String formCategory3;
    @Schema(description = "거래처")
    private String vendors;
    @Schema(description = "기타메모")
    private String description;
    @Schema(description = "요청자 uid")
    private String requesterUid;
    @Schema(description = "자재구분ID / 1: 주자재, 2: 소모자재, 기타, 3: 신규")
    private Long materialTypeId;
    @Schema(description = "지급구분ID / 1: 지급, 2: 미지급, 3: 미지정(신규)")
    private Long supplyTypeId;
}
