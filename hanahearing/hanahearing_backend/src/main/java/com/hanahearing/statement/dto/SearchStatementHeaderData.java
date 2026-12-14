package com.hanahearing.statement.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class SearchStatementHeaderData {
    @Schema(description = "년도")
    private Integer year;

    @Schema(description = "월")
    private Integer month;

    @Schema(description = "프랜차이즈 ID")
    private Integer franchiseId;

    public SearchStatementHeaderData(Integer year, Integer month, Integer franchiseId) {
        this.year = year;
        this.month = month;
        this.franchiseId = franchiseId;
    }
}
