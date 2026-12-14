package com.straumann.common;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class PaginationReq {

    @Schema(description = "페이지네이션 페이지 당 데이터 갯수", example = "10")
    @Positive
    private Integer limit = 10;

    @Schema(description = "페이지네이션 현재 페이지 번호", example = "1")
    @Positive
    private Integer page = 1;

    @Schema(hidden = true)
    private Integer offset;

    @Schema(hidden = true)
    public Integer getOffset() {
        if (limit == null || page == null) {
            return null;
        }
        return (page - 1) * limit;
    }

    public PaginationReq(int page) {
        this.page = page;
    }

    public void setOffset() {
        if (limit != null && page != null) {
            this.offset = (page - 1) * limit;
        }
    }
}