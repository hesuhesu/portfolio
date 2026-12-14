package com.ctl.ocr.dto.res;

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
public class OcrExtractRes {

    @Schema(description = "OCR 추출 결과 목록")
    private List<OcrExtractItemRes> results;

    @Schema(description = "처리된 문서 수")
    private int processedCount;
}
