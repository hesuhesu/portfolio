package com.ctl.daily.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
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
public class DailyReportListItemRes {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "Delivery No")
    private String deliveryNo;

    @Schema(description = "Line No")
    private String lineNo;

    @Schema(description = "Order No")
    private String orderNo;

    @Schema(description = "Material No")
    private String materialNo;

    @Schema(description = "Description")
    private String description;

    @Schema(description = "Qty")
    private Integer qty;

    @Schema(description = "UOM")
    private String uom;

    @Schema(description = "UNIT_PRICE")
    private BigDecimal unitPrice;

    @Schema(description = "EXTENDED_PRICE")
    private BigDecimal extendedPrice;

    @Schema(description = "COO")
    private String coo;

    @Schema(description = "HTS_2000")
    private String hts2000;

    @Schema(description = "TRACK_NUMBER")
    private String trackNumber;
}
