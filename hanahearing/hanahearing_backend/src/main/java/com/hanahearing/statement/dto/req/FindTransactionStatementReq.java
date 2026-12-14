package com.hanahearing.statement.dto.req;

import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class FindTransactionStatementReq extends PaginationReq {
    @Schema(description = "가맹점ID", example = "1")
    @NotNull(message = "가맹점ID는 필수입니다.")
    private Integer franchiseId;

    @Schema(description = "시작기간 예 : 2010-01-01T00:00:00.000Z")
    @NotNull(message = "시작 기간은 필수입니다.")
    private LocalDate startAt;

    @Schema(description = "종료기간 예 2025-08-01 월 형식")
    @NotNull(message = "종료 기간은 필수입니다.")
    private LocalDate endAt;
}
