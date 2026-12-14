package com.ctl.result.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FinalResultListItemRes {

    @Schema(description = "final_result PK")
    private Long id;

    @Schema(description = "progress_status PK")
    private Long progressStatusId;

    @Schema(description = "Invoice No. (progress_status.invoice_no)")
    private String invoiceNo;

    @Schema(description = "결과 파일 URL")
    private String url;

    @Schema(description = "생성일시")
    private LocalDateTime createdAt;
}
