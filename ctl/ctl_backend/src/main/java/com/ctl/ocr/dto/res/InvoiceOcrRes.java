package com.ctl.ocr.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InvoiceOcrRes {

    @Schema(description = "invoice No")
    private String invoiceNo;

    @Schema(description = "Invoice Total")
    private String invoiceTotal;

    @Schema(description = "Exporter(회사명)")
    private String exporter;

    @Schema(description = "Consignee(해외거래처) — 좌측 최상단, 인쇄된 Sdn/Sdn. Bhd. 바로 왼쪽 회사명")
    private String consignee;

    @Schema(description = "품목 라인 (materialNo, quantity, uom, coo, unitPrice, hsCode)")
    private List<InvoiceOcrLineRes> lines;
}
