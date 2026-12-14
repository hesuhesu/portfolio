package com.ctl.ocr.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InvoiceOcrLineRes {

    @Schema(description = "Material No")
    private String materialNo;

    @Schema(description = "Quantity")
    private String quantity;

    @Schema(description = "UOM")
    private String uom;

    @Schema(description = "COO (원산지)")
    private String coo;

    @Schema(description = "Unit Price")
    private String unitPrice;

    @Schema(description = "Extended Price (라인 금액)")
    private String extendedPrice;

    @Schema(description = "HS CODE")
    private String hsCode;

    @Schema(description = "라인 넘버 (선택)")
    private String lineNo;
}
