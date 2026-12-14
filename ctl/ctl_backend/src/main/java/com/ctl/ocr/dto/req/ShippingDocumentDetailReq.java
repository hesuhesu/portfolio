package com.ctl.ocr.dto.req;

import com.ctl.ocr.support.ShippingDocumentType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ShippingDocumentDetailReq {

    @NotBlank(message = "invoiceNo는 필수입니다.")
    @Schema(description = "Invoice No", example = "INV-001", requiredMode = Schema.RequiredMode.REQUIRED)
    private String invoiceNo;

    @NotNull(message = "documentType은 필수입니다.")
    @Schema(description = "문서 종류 (BL, INV, IP, PL)", example = "BL", requiredMode = Schema.RequiredMode.REQUIRED)
    private ShippingDocumentType documentType;
}
