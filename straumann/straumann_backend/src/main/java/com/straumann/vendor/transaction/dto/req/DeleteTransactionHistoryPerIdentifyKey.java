package com.straumann.vendor.transaction.dto.req;

import com.straumann.vendor.transaction.dto.enums.TransactionType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DeleteTransactionHistoryPerIdentifyKey {
    @Schema(description = "삭제할 종류")
    private TransactionType transactionType;
    @Schema(description = "삭제할 identifyKey")
    private String identifyKey;
}
