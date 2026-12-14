package com.hanahearing.customer.dto.memo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import java.time.LocalDate;

@Data
public class PatchMemoReq {
    private Long memoId;
    @Schema(description = "기준일자")
    private LocalDate date;
    @Schema(description = "메모내용")
    private String memo;
    @Schema(description = "가맹점 ID")
    private Long franchiseId;
}
