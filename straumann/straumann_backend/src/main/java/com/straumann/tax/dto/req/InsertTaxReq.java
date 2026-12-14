package com.straumann.tax.dto.req;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class InsertTaxReq {
    private int excelRowNum;
    private String code;
    private LocalDate invoiceDate;
    private Integer docAmount;
    private Integer baseAmount;
    private Integer taxAmount;
    private String identifyKey;
    private String invoiceNo;
    private String crcy;
}
