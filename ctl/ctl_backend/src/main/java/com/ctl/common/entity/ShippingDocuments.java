package com.ctl.common.entity;

import com.ctl.common.entity.enums.OcrProcessStatus;
import com.ctl.ocr.support.ShippingDocumentType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Schema(description = "선적 서류")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ShippingDocuments {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "파일url 이름")
    private String fileUrl;

    @Schema(description = "파일이름")
    private String fileName;

    @Schema(description = "생성시각")
    private LocalDateTime createdAt;

    @Schema(description = "OCR진행상황 (0 : OCR대기중, 1 : OCR완료)")
    private OcrProcessStatus ocrStatus;

    @Schema(description = "식별자")
    private String identifyKey;

    @Schema(description = "문서 유형 (BL, INV, PL — DB 저장값)")
    private ShippingDocumentType type;

    @Schema(description = "파일 용량(bytes)")
    private Long fileSize;

    @Schema(description = "쪽수")
    private Integer pageCount;

    @Schema(description = "삭제 여부 (0: 사용, 1: 삭제)")
    private Boolean isDelete;
}
