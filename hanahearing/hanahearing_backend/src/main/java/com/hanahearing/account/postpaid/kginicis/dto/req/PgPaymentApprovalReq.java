package com.hanahearing.account.postpaid.kginicis.dto.req;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.Map;

@Data
@AllArgsConstructor
@Builder
public class PgPaymentApprovalReq {
    @JsonProperty(value = "resultCode")
    private String resultCode;

    @JsonProperty(value = "resultMsg")
    private String resultMsg;

    @JsonProperty(value = "mid")
    private String mid;

    @JsonProperty(value = "orderNumber")
    private String orderNumber;

    @JsonProperty(value = "authToken")
    private String authToken;

    @JsonProperty(value = "idc_name")
    private String idcName;

    @JsonProperty(value = "authUrl")
    private String authUrl;

    @JsonProperty(value = "netCancelUrl")
    private String netCancelUrl;

    @JsonProperty(value = "charset")
    private String charset;

    @JsonProperty(value = "merchantData")
    private String merchantData;

    public static PgPaymentApprovalReq fromMap(Map<String, String> reqMap) {
        return PgPaymentApprovalReq.builder()
                .resultCode(reqMap.get("resultCode"))
                .resultMsg(reqMap.get("resultMsg"))
                .mid(reqMap.get("mid"))
                .orderNumber(reqMap.get("orderNumber"))
                .authToken(reqMap.get("authToken"))
                .idcName(reqMap.get("idc_name"))
                .authUrl(reqMap.get("authUrl"))
                .netCancelUrl(reqMap.get("netCancelUrl"))
                .charset(reqMap.get("charset"))
                .merchantData(reqMap.get("merchantData"))
                .build();
    }
}
