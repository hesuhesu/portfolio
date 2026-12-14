package com.hanahearing.orders.kginicis.dto.res;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.hanahearing.domain.PgCancelLog;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PgPartCancelRes {

    @JsonProperty("resultCode") // 결과코드: "00" 성공, 이외 실패
    private String resultCode;

    @JsonProperty("resultMsg") // 결과메세지
    private String resultMsg;

    @JsonProperty("prtcDate") // 취소일자 [YYYYMMDD]
    private String prtcDate;

    @JsonProperty("prtcTime") // 취소시간 [hhmmss]
    private String prtcTime;

    @JsonProperty("tid") // 부분취소 거래번호
    private String tid;

    @JsonProperty("prtcTid") // 원 승인 거래번호
    private String prtcTid;

    @JsonProperty("prtcPrice") // 부분취소금액
    private String prtcPrice;

    @JsonProperty("prtcRemains") // 부분취소 후 남은금액
    private String prtcRemains;

    @JsonProperty("prtcCnt") // 부분취소 요청 횟수
    private String prtcCnt;

    @JsonProperty("prtcType") // 부분취소 구분 ["0":재승인방식, "1":부분취소]
    private String prtcType;

    @JsonProperty("pointAmount") // 부분취소 시 취소된 포인트 금액
    private String pointAmount;

    @JsonProperty("discountAmount") // 부분취소 시 취소된 할인 금액
    private String discountAmount;

    @JsonProperty("creditAmount") // 부분취소 시 취소된 여신 금액
    private String creditAmount;

    @JsonProperty("cashReceiptAmount") // 현금영수증 발행 대상 금액
    private String cashReceiptAmount;

    public PgCancelLog toEntity(Long ordersId, String tid){
        return PgCancelLog.builder()
                .ordersId(ordersId)
                .tid(tid)
                .resultCode(this.resultCode)
                .resultMsg(this.resultMsg)
                .prtcDate(this.prtcDate)
                .prtcTid(this.prtcTid)
                .newTid(this.tid)
                .prtcPrice(this.prtcPrice)
                .prtcRemains(this.prtcRemains)
                .prtcCnt(this.prtcCnt)
                .prtcType(this.prtcType)
                .pointAmount(this.pointAmount)
                .discountAmount(this.discountAmount)
                .creditAmount(this.creditAmount)
                .cashReceiptAmount(this.cashReceiptAmount)
                .canceledAt(LocalDateTime.parse(prtcDate + prtcTime, DateTimeFormatter.ofPattern("yyyyMMddHHmmss")))
                .cancelType("P")
                .build();
    }
}
