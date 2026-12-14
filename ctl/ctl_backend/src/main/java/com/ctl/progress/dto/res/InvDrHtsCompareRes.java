package com.ctl.progress.dto.res;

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
public class InvDrHtsCompareRes {

    @Schema(description = "Invoice No")
    private String invoiceNo;

    @Schema(description = "앞자리 비교 길이")
    private int prefixLength;

    @Schema(description = "Line별 HTS 비교 결과")
    private List<Item> items;

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Item {

        @Schema(description = "Line No")
        private String lineNo;

        @Schema(description = "INV OCR HTS 원문")
        private String invHts;

        @Schema(description = "INV HTS 앞자리")
        private String invHtsPrefix;

        @Schema(description = "DR HTS 원문")
        private String drHts;

        @Schema(description = "DR HTS 앞자리")
        private String drHtsPrefix;

        @Schema(description = "앞자리 일치 여부")
        private boolean matched;
    }
}
