package com.ctl.common.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "데일리 리포트 데이터")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DailyReportData {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "업로더(member의 외래키)")
    private Long uploaderId;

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

    @Schema(description = "HTS")
    private String hts;

    @Schema(description = "TRACK_NUMBER")
    private String trackNumber;

    @Schema(description = "AGI")
    private String agi;

    @Schema(description = "INV_DATE")
    private String invDate;

    @Schema(description = "PLANT")
    private String plant;

    @Schema(description = "SHIP_CNTRY")
    private String shipCntry;

    @Schema(description = "SLOC")
    private String sloc;

    @Schema(description = "Shipping_Point")
    private String shippingPoint;

    @Schema(description = "Shipping_Point_Name")
    private String shippingPointName;

    @Schema(description = "Item_No")
    private String itemNo;

    @Schema(description = "Ship To No")
    private String shipToNo;

    @Schema(description = "Ship To Name")
    private String shipToName;

    @Schema(description = "Street")
    private String street;

    @Schema(description = "Inco_Term")
    private String incoTerm;

    @Schema(description = "City")
    private String city;

    @Schema(description = "Region")
    private String region;

    @Schema(description = "PostalCode")
    private String postalCode;

    @Schema(description = "Country")
    private String country;

    @Schema(description = "CARRIER")
    private String carrier;

    @Schema(description = "ReportRegion")
    private String reportRegion;

    @Schema(description = "ShippingPlntStdCost")
    private BigDecimal shippingPlntStdCost;

    @Schema(description = "HTS_2000")
    private String hts2000;

    @Schema(description = "NetWeight")
    private BigDecimal netWeight;

    @Schema(description = "WeightUnit")
    private String weightUnit;

    @Schema(description = "ECCN")
    private String eccn;

    @Schema(description = "DPrio")
    private String dPrio;

    @Schema(description = "생성자 member id")
    private Long createdBy;

    @Schema(description = "수정자 member id")
    private Long updatedBy;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;
}
