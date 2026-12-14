package com.ctl.ocr.dto.res;

import com.ctl.common.entity.BillOfLandingOcr;
import com.ctl.common.entity.PackingListOcr;
import com.ctl.ocr.support.ShippingDocumentType;
import com.fasterxml.jackson.annotation.JsonInclude;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonInclude(JsonInclude.Include.NON_NULL)
public class OcrExtractItemRes {

    @Schema(description = "원본 파일명")
    private String fileName;

    @Schema(description = "문서 유형 (BL, INV, IP=Invoice+P/L 합본, PL)")
    private ShippingDocumentType documentType;

    @Schema(description = """
            B/L OCR 결과 (invoiceNo별 배열).
            /upload ocrResults.billOfLanding 으로 매핑 (접미사 Ocr 제거)
            """)
    private List<BillOfLandingOcr> billOfLandingOcr;

    @Schema(description = """
            Invoice OCR 결과 (invoiceNo별 그룹, lines에 품목 정보만).
            /upload ocrResults.invoice 으로 매핑
            """)
    private List<InvoiceOcrRes> invoiceOcr;

    @Schema(description = """
            Packing List OCR 결과 (invoiceNo별 배열, 없으면 null/_IP에서 P/L 없음).
            /upload ocrResults.packingList 로 매핑
            """)
    private List<PackingListOcr> packingListOcr;
}
