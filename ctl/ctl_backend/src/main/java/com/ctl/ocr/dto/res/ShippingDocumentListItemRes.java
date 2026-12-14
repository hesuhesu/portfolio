package com.ctl.ocr.dto.res;

import com.ctl.ocr.support.ShippingDocumentType;
import com.fasterxml.jackson.annotation.JsonInclude;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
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
public class ShippingDocumentListItemRes {

    @Schema(description = "shipping_documents PK")
    private Long id;

    @Schema(description = "업로드일")
    private LocalDateTime uploadedAt;

    @Schema(description = "문서 종류 (BL, INV, IP, PL)")
    private ShippingDocumentType documentType;

    @Schema(description = "파일명")
    private String fileName;

    @Schema(description = "Invoice No")
    private String invoiceNo;

    @Schema(description = "B/L No")
    private String blNo;
}
