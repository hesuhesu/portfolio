package com.ctl.progress.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class InvDrHtsCompareReq {

    @Schema(description = "Invoice No", example = "815835721")
    @NotBlank
    private String invoiceNo;

    @Schema(description = "HTS 앞자리 비교 길이", example = "6")
    @Min(1)
    private int prefixLength;

    @Schema(description = "OCR로 추출된 INV Line별 HTS 목록")
    @Valid
    @NotEmpty
    private List<InvLineHts> invLines;

    @Getter
    @Setter
    public static class InvLineHts {

        @Schema(description = "Line No", example = "10")
        @NotBlank
        private String lineNo;

        @Schema(description = "INV OCR HTS", example = "9032890090")
        @NotBlank
        private String hts;
    }
}
