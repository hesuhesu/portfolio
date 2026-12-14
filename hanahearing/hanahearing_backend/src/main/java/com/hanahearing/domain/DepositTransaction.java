package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class DepositTransaction {

    private Long depositTransactionId;
    private Integer franchiseId;
    private String type;
    private Long amount;
    private Integer userId;
    private Long balance;
    private String refTableName;
    private String refTablePk;
    private String taxInvoiceIssued;
}
