package com.hanahearing.orders.kginicis.dto.req;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PgPartCancelReq {

    @JsonProperty("mid") // 상점아이디
    private String mid;

    @JsonProperty("type") // 요청서비스 ["partialRefund" 고정]
    private String type;

    @JsonProperty("timestamp") // 전문생성시간 [YYYYMMDDhhmmss]
    private String timestamp;

    @JsonProperty("clientIp") // 가맹점 요청 서버IP
    private String clientIp;

    @JsonProperty("hashData") // SHA512 HASH 값 (INIAPIKey + mid + type + timestamp + data)
    private String hashData;

    @JsonProperty("data") // 요청 데이터
    private PgPartCancelData data;

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class PgPartCancelData {

        @JsonProperty("tid") // 취소요청할 승인TID
        private String tid;

        @JsonProperty("msg") // 취소요청 사유
        private String msg;

        @JsonProperty("price") // 취소요청 금액
        private String price;

        @JsonProperty("confirmPrice") // 부분취소 후 남은 금액
        private String confirmPrice;

        @JsonProperty("currency") // 통화 (WON, USD)
        private String currency;

        @JsonProperty("tax") // 부가세
        private String tax;

        @JsonProperty("taxFree") // 비과세
        private String taxFree;
    }
}
