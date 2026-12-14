package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
public class TransactionStatement {
    @Schema(description = "거래 명세서 ID")
    private Long transactionStatementId;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "삭제 여부")
    private Boolean isDeleted;

    @Schema(description = "삭제 일시")
    private LocalDateTime deletedAt;

    @Schema(description = "주문 아이템 ID")
    private Long ordersItemId;

    @Schema(description = "수리 아이템 ID")
    private Long repairsItemId;

    @Schema(description = "거래 명세서 헤더 ID")
    private Integer transactionStatementHeaderId;

    public TransactionStatement(Long ordersItemId, Integer transactionStatementHeaderId) {
        this.ordersItemId = ordersItemId;
        this.transactionStatementHeaderId = transactionStatementHeaderId;
    }
}
