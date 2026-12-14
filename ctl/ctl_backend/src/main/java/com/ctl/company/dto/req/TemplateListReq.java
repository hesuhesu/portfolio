package com.ctl.company.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TemplateListReq {

    @Schema(description = "페이지 번호", example = "1", defaultValue = "1")
    private int page = 1;

    @Schema(description = "페이지 크기", example = "20", defaultValue = "20")
    private int size = 20;

    @Schema(description = "정렬 필드 (id, name: 표시명, type: 데이터 유형, description: 비고)", example = "name")
    private String sortBy;

    @Schema(description = "정렬 방향 (ASC, DESC)", example = "DESC")
    private String sortDirection;

    @Schema(hidden = true)
    public int getOffset() {
        return (page - 1) * size;
    }
}
