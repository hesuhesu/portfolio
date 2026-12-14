package com.hanahearing.call.history.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CallHistoryCustomerPhoneNumberAddReq {

    @Schema(description = "통화기록 - 고객 번호 ID")
    private Integer callHistoryCustomerPhoneNumberId;

    @Schema(description = "고객 ID")
    private Integer customerId;

    @Schema(description = "통화 기록 ID")
    private Integer callHistoryId;
}
