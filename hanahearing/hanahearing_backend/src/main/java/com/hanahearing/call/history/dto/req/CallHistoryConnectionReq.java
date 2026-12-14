package com.hanahearing.call.history.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CallHistoryConnectionReq {

    @Schema(description = "전화번호")
    @NotBlank(message = "전화번호(phoneNumber) 입력은 필수입니다.")
    private String phoneNumber;

    @Schema(description = "통화 이벤트 ID")
    @NotBlank(message = "통화 이벤트 ID(eventId) 입력은 필수입니다.")
    private String eventId;

    @Schema(description = "고객 전화번호 ID")
    @NotNull(message = "고객 전화번호 ID(customerPhoneNumberId) 입력은 필수입니다.")
    private Integer customerPhoneNumberId;

    @Schema(description = "통화 기록 - 고객 번호 ID")
    @NotNull(message = "통화기록 - 고객 번호 ID(callHistoryCustomerPhoneNumberId) 입력은 필수입니다.")
    private Integer callHistoryCustomerPhoneNumberId;
}
