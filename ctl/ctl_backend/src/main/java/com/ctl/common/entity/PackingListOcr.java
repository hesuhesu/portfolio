package com.ctl.common.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "P/L OCR결과")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PackingListOcr {

    @Schema(hidden = true)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Long id;

    @Schema(description = "Invoice No")
    private String invoiceNo;

    @Schema(description = "Pieces (총 포장 수량)")
    private String pieces;

    @Schema(hidden = true)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Long shippingDocumentsId;
}
