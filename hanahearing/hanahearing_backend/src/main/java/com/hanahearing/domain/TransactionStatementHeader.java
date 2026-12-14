package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
public class TransactionStatementHeader {
    @Schema(description = "거래 명세서 헤더 ID")
    private Integer transactionStatementHeaderId;

    @Schema(description = "년도")
    private Integer year;

    @Schema(description = "월")
    private Integer month;

    @Schema(description = "프랜차이즈 ID")
    private Integer franchiseId;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    @Schema(description = "발행일")
    private String issueDate;

    @Schema(description = "발행일")
    private LocalDateTime issueTimestamp;

    @Schema(description = "거래 명세서 기본 정보 ID")
    private Integer transactionStatementBasicId = 1;

    @Schema(description = "비고")
    private String remark;

    public TransactionStatementHeader(Integer year, Integer month, Integer franchiseId, String issueDate, Integer transactionStatementBasicId) {
        this.year = year;
        this.month = month;
        this.franchiseId = franchiseId;
        this.issueDate = issueDate;
        this.transactionStatementBasicId = transactionStatementBasicId;
        this.remark = "";
    }

    public TransactionStatementHeader(Integer year, Integer month, Integer franchiseId, String issueDate, LocalDateTime issueTimestamp, Integer transactionStatementBasicId) {
        this.year = year;
        this.month = month;
        this.franchiseId = franchiseId;
        this.issueDate = issueDate;
        this.issueTimestamp = issueTimestamp;
        this.transactionStatementBasicId = transactionStatementBasicId;
        this.remark = "";
    }
}