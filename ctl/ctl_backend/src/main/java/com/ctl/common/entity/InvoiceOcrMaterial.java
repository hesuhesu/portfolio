package com.ctl.common.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder(toBuilder = true)
@NoArgsConstructor
@AllArgsConstructor
public class InvoiceOcrMaterial {

    private Long id;
    private Long invoiceOcrId;
    private String materialNo;
    private String quantity;
    private String uom;
    private String unitPrice;
    private String coo;
    private String hsCode;
    private String lineNo;
    private String extendedPrice;
}
