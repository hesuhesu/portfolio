package com.hanahearing.orders.kginicis.dto.req;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PgWholeCancelReq {
    @JsonProperty("mid") // 상점 ID
    private String mid;

    @JsonProperty("type") // 요청서비스 ["refund" 고정]
    private String type;

    @JsonProperty("timestamp") // 전문생성시간 [YYYYMMDDhhmmss]
    private String timestamp;

    @JsonProperty("clientIp") // 가맹점 요청 서버IP (추후 거래 확인 등에 사용됨)
    private String clientIp;

    @JsonProperty("hashData") // SHA512 HASH 한 값 대상 : INIAPIKey + mid + type + timestamp + data
    private String hashData;

    @JsonProperty("data") // 요청데이터
    private PgWholeCancelData data;

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class PgWholeCancelData {
        @JsonProperty("tid") // 취소요청할 승인TID
        private String tid;

        @JsonProperty("msg") // 취소요청 사유
        private String msg;
    }
}