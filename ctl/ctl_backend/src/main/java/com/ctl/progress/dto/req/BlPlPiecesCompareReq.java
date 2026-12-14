package com.ctl.progress.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BlPlPiecesCompareReq {

    @Schema(description = "B/L OCR pieces", example = "6")
    @NotBlank
    private String blPieces;

    @Schema(description = "P/L OCR pieces", example = "6")
    @NotBlank
    private String plPieces;
}
