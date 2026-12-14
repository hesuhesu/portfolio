package com.ctl.common.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "상업송장 OCR 결과")
@Data
@Builder(toBuilder = true)
@NoArgsConstructor
@AllArgsConstructor
public class InvoiceOcr {

    @Schema(hidden = true)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Long id;

    @Schema(hidden = true)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Long invoiceOcrId;

    @Schema(description = "invoice No")
    private String invoiceNo;

    @Schema(description = "Material No")
    private String materialNo;

    @Schema(description = "Quantity")
    private String quantity;

    @Schema(description = "UOM")
    private String uom;

    @Schema(description = "Unit Price")
    private String unitPrice;

    @Schema(description = "Extended Price (라인 금액)")
    private String extendedPrice;

    @Schema(description = "COO (원산지)")
    private String coo;

    @Schema(description = "Invoice Total")
    private String invoiceTotal;

    @Schema(description = "HS CODE")
    private String hsCode;

    @Schema(description = "Exporter(회사명)")
    private String exporter;

    @Schema(description = "Consignee(수하인)")
    private String consignee;

    @Schema(description = "ITEM No (invoice_ocr_material.line_no, 데일리 리포트 line_no와 대조)")
    private String lineNo;

    @Schema(hidden = true)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Long shippingDocumentsId;
}
