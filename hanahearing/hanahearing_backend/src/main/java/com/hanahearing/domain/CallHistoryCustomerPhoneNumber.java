package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CallHistoryCustomerPhoneNumber {

    @Schema(description = "통화 기록 - 고객 전화번호 ID (PK)")
    private Integer callHistoryCustomerPhoneNumberId;

    @Schema(description = "통화 기록 ID (FK)")
    private Integer callHistoryId;

    @Schema(description = "고객 전화번호 ID (FK)")
    private Integer customerPhoneNumberId;

    @Schema(description = "생성 일자")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일자")
    private LocalDateTime updatedAt;
}
