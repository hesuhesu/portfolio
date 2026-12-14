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
public class OrderNoPrefixCheckRes {

    @Schema(description = "Invoice No")
    private String invoiceNo;

    @Schema(description = "검사 prefix")
    private String prefix;

    @Schema(description = "Order No 시작(prefix) 일치 항목 존재 여부")
    private boolean hasStartsWithMatch;

    @Schema(description = "Order No 끝(prefix) 일치 항목 존재 여부")
    private boolean hasEndsWithMatch;

    @Schema(description = "첫 번째 Order No (DR id ASC 기준, 없으면 null)")
    private String firstOrderNo;

    @Schema(description = "Daily Report 라인별 검사 결과")
    private List<Item> items;

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Item {

        @Schema(description = "서순 (1부터 시작, DR id ASC 기준)")
        private int orderSeq;

        @Schema(description = "Line No")
        private String lineNo;

        @Schema(description = "Order No")
        private String orderNo;

        @Schema(description = "prefix로 시작하는지")
        private boolean startsWithPrefix;

        @Schema(description = "prefix로 끝나는지")
        private boolean endsWithPrefix;
    }
}
