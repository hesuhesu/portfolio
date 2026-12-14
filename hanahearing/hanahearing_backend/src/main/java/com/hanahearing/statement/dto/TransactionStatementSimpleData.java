package com.hanahearing.statement.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class TransactionStatementSimpleData {
    @Schema(description = "No.")
    private Integer index;

    @Schema(description = "거래 명세서 헤더 ID")
    private Integer transactionStatementHeaderId;

    @Schema(description = "제목")
    private String title;

    @Schema(description = "년도")
    private Integer year;

    @Schema(description = "월")
    private Integer month;

    @Schema(description = "발행일")
    private String issueDate;
}
