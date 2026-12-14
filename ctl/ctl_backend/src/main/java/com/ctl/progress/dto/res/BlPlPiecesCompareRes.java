package com.ctl.progress.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BlPlPiecesCompareRes {

    @Schema(description = "B/L pieces")
    private String blPieces;

    @Schema(description = "P/L pieces")
    private String plPieces;

    @Schema(description = "일치 여부")
    private boolean matched;
}
