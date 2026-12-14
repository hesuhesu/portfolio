package com.hanahearing.account.postpaid.dto.request;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "미수금 결제 요청 DTO")
public class PostpaidPaymentRequest {
    @Schema(description = "후입금 ID 리스트")
    private List<Long> postpaidIdList;
    @Schema(description = "결제 방식 (D-예치금, C-카드(PG))")
    private String paidMethod;
}
