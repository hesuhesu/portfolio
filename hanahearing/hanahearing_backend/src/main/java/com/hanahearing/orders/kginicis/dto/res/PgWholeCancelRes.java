package com.hanahearing.orders.kginicis.dto.res;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.hanahearing.domain.PgCancelLog;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class PgWholeCancelRes {
    @JsonProperty("resultCode")
    private String resultCode;

    @JsonProperty("resultMsg")
    private String resultMsg;

    @JsonProperty("cancelDate")
    private String cancelDate;

    @JsonProperty("cancelTime")
    private String cancelTime;

    @JsonProperty("cshrCancelNum")
    private String cshrCancelNum;

    @JsonProperty("detailResultCode")
    private String detailResultCode;

    @JsonProperty("receiptInfo")
    private String receiptInfo;

    public PgCancelLog toEntity(Long ordersId, String tid){
        return PgCancelLog.builder()
                .ordersId(ordersId)
                .resultCode(this.resultCode)
                .resultMsg(this.resultMsg)
                .cancelDate(this.cancelDate)
                .cancelTime(this.cancelTime)
                .cshrCancelNum(this.cshrCancelNum)
                .detailResultCode(this.detailResultCode)
                .receiptInfo(this.receiptInfo)
                .tid(tid)
                .canceledAt(LocalDateTime.parse(cancelDate + cancelTime, DateTimeFormatter.ofPattern("yyyyMMddHHmmss")))
                .cancelType("W")
                .build();
    }
}
