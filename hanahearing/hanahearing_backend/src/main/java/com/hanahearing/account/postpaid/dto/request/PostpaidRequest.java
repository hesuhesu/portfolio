package com.hanahearing.account.postpaid.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "후입금 요청 DTO - 수리 페이지에서 사용")
public class PostpaidRequest {

    @Schema(description = "가맹점 ID")
    private Integer franchiseId;
    @Schema(description = "수리 ID")
    private Long repairId;
    @Schema(description = "후입금 신청 금액")
    private Long amount;

}
