package com.ctl.daily.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@EqualsAndHashCode
public class DailyReportDuplicateKeyRes {

    @Schema(description = "Delivery No")
    private String deliveryNo;

    @Schema(description = "Line No")
    private String lineNo;
}
