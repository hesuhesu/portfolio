package com.straumann.tax.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DeleteTaxPerIdentifyKeyReq {
    @Schema(description = "삭제할 identifyKey값")
    private String identifyKey;
}
