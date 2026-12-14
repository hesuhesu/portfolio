package com.healingsam.angeljournal.common;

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
    private Integer limit;

    @Schema(description = "페이지네이션 현재 페이지 번호", example = "1")
    @Positive
    private Integer pageNo;

    @Schema(hidden = true)
    private Integer offset;

    @Schema(hidden = true)
    public Integer getOffset() {
        if (limit == null || pageNo == null) {
            return null;
        }
        return (pageNo - 1) * limit;
    }

    public PaginationReq(int pageNo) {
        this.pageNo = pageNo;
    }

    public void setOffset() {
        if (limit != null && pageNo != null) {
            this.offset = (pageNo - 1) * limit;
        }
    }
}