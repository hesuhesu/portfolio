package com.ctl.ocr.dto.res;

import com.ctl.common.entity.BillOfLandingOcr;
import com.ctl.common.entity.InvoiceOcr;
import com.ctl.common.entity.PackingListOcr;
import com.ctl.ocr.support.ShippingDocumentType;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonInclude;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ShippingDocumentDetailRes {

    @Schema(description = "shipping_documents PK")
    private Long id;

    @Schema(description = "파일명")
    private String fileName;

    @Schema(description = "파일 URL")
    private String fileUrl;

    @Schema(description = "페이지 수")
    private Integer pageCount;

    @Schema(description = "문서 종류 (BL, INV, IP, PL)")
    private ShippingDocumentType documentType;

    @Schema(description = "B/L OCR 결과 (documentType=BL)")
    private BillOfLandingOcr billOfLandingOcr;

    @Schema(description = "Invoice OCR 결과 (invoiceNo별 그룹, lines에 품목 정보만)")
    private List<InvoiceOcrRes> invoiceOcr;

    @JsonIgnore
    private List<InvoiceOcr> invoiceOcrRows;

    @Schema(description = "Packing List OCR 결과 (documentType=PL)")
    private PackingListOcr packingListOcr;
}
