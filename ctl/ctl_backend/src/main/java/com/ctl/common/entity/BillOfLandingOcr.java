package com.ctl.common.entity;

import com.ctl.common.entity.enums.BillOfLandingType;
import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "B/L OCR추출 결과")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BillOfLandingOcr {

    @Schema(hidden = true)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Long id;

    @Schema(description = "invoice No")
    private String invoiceNo;

    @Schema(description = "B/L No")
    private String blNo;

    @Schema(description = "총량")
    private String weight;

    @Schema(description = "포장수량")
    private String pieces;

    @Schema(description = "발송지")
    private String shipper;

    @Schema(description = "수령자")
    private String consignee;

    @Schema(description = "B/L 유형 (AWB, FedEx, DHL/WPX)")
    private BillOfLandingType type;

    @Schema(hidden = true)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Long shippingDocumentsId;
}
