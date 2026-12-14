package com.hanahearing.account.postpaid.kginicis.dto.res;

import com.hanahearing.domain.PaymentCancelFailLog;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.Map;

@Data
@AllArgsConstructor
@Builder
public class PgPaymentVoidRes {
    @Schema(description = "결과 코드 (0000: 성공, 그 외 실패)")
    private String resultCode;

    @Schema(description = "결과 메시지")
    private String resultMsg;

    @Schema(description = "타임스탬프 (밀리초 단위)")
    private String timestamp;

    @Schema(description = "거래 번호 (TID)")
    private String tid;

    @Schema(description = "상점 아이디 (MID)")
    private String mid;

    @Schema(description = "주문 번호 (MOID)")
    private String oid;

    @Schema(description = "지불 수단")
    private String selectPayMethod;

    public static PgPaymentVoidRes fromMap(Map<String, String> apiRes){
        return PgPaymentVoidRes.builder()
                .resultCode(apiRes.get("resultCode"))
                .resultMsg(apiRes.get("resultMsg"))
                .timestamp(apiRes.get("timestamp"))
                .tid(apiRes.get("tid"))
                .mid(apiRes.get("mid"))
                .oid(apiRes.get("MOID"))
                .selectPayMethod(apiRes.get("selectPayMethod"))
                .build();
    }

    public PaymentCancelFailLog toEntity(String totPrice){
        return PaymentCancelFailLog.builder()
                .resultCode(this.resultCode)
                .resultMsg(this.resultMsg)
                .timestamp(this.timestamp)
                .tid(this.tid)
                .mid(this.mid)
                .oid(this.oid)
                .selectPayMethod(this.selectPayMethod)
                .amount(Long.parseLong(totPrice))
                .build();
    }
}
