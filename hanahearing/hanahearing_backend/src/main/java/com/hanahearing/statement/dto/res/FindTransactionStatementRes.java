package com.hanahearing.statement.dto.res;

import com.hanahearing.statement.dto.TransactionStatementSimpleData;
import com.hanahearing.statement.dto.req.FindTransactionStatementReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
@Builder
public class FindTransactionStatementRes {
    @Schema(description = "데이터 리스트")
    private List<TransactionStatementSimpleData> transactionStatementSimpleDataList;

    @Schema(description = "전체 개수")
    private Integer totalCount;

    public static FindTransactionStatementRes fromData(FindTransactionStatementReq req, List<TransactionStatementSimpleData> transactionStatementSimpleDataList, int totalCount) {
        for (int i = 0; i < transactionStatementSimpleDataList.size(); i++) {
            TransactionStatementSimpleData transactionStatementSimpleData = transactionStatementSimpleDataList.get(i);
            transactionStatementSimpleData.setIndex(req.getOffset() + i + 1);
        }

        return FindTransactionStatementRes.builder()
                .transactionStatementSimpleDataList(transactionStatementSimpleDataList)
                .totalCount(totalCount)
                .build();
    }
}
