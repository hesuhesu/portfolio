package com.straumann.vendor.transaction.dto.req;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class InsertBalanceReq {
    private int excelRowNum;
    private String account;
    private Integer xAmountInLocalCurrency;
    private LocalDateTime baseDate;
    private String identifyKey;
    private String address;
    private String country;
    private String currency;
    private Integer withIn90Days;
    private Integer days91_120Balance;
    private Integer days121_150Balance;
    private Integer days151_180Balance;
    private Integer days181_210Balance;
    private Integer over211DaysBalance;
}
