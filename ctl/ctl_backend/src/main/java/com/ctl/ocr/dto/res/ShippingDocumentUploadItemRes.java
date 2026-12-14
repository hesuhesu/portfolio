package com.ctl.ocr.dto.res;

import com.ctl.common.entity.enums.OcrProcessStatus;
import com.ctl.ocr.support.ShippingDocumentType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ShippingDocumentUploadItemRes {

    @Schema(description = "shipping_documents PK")
    private Long shippingDocumentId;

    @Schema(description = "식별자 (UUID)")
    private String identifyKey;

    @Schema(description = "파일 다운로드 URL")
    private String fileUrl;

    @Schema(description = "원본 파일명")
    private String fileName;

    @Schema(description = "문서 유형 (BL, INV, IP, PL). IP 업로드의 INV 행은 IP")
    private ShippingDocumentType type;

    @Schema(description = "이 문서에 매핑된 invoiceNo")
    private String invoiceNo;

    @Schema(description = "파일 용량(bytes)")
    private Long fileSize;

    @Schema(description = "쪽수")
    private Integer pageCount;

    @Schema(description = "OCR 진행상황 (0: OCR대기중, 1: OCR완료)")
    private OcrProcessStatus ocrStatus;
}
