package com.hanahearing.customer.dto.memo;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import java.time.LocalDate;

@Data
public class CreateMemoReq {
    @Hidden
    private Long memoId;
    @Schema(description = "프랜차이즈 id")
    private Long franchiseId;
    @Schema(description = "기준일자")
    private LocalDate date;
    @Schema(description = "메모내용")
    private String memo;
}
