package com.hanahearing.account.postpaid.kginicis.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PgRequestInitRes {
    @JsonProperty(value = "version")
    private String version;

    @Schema(description = "지불 수단 : 여러 지불 수단 선택 시 : 사용, 신용카드Card, 실시간계좌이체DirectBank, 가상계좌(무통장입금)VBank, 휴대폰HPP, 폰빌전화결제PhoneBill, 문화상품권Culture, " +
            "스마트문상DGCL, 도서문화상품권Bcsh, 해피머니상품권HPMN, 틴캐시TeenCash, 페이핀Paypin, OKCashbag포인트OCBPoint, 포인트POINT, 상품권GiftCard")
    @JsonProperty(value = "gopaymethod")
    private String gopaymethod;

    @JsonProperty(value = "mid")
    private String mid;

    @JsonProperty(value = "oid")
    private String oid;

    @JsonProperty(value = "price")
    private String price;

    @JsonProperty(value = "timestamp")
    private String timestamp;

    @JsonProperty(value = "use_chkfake")
    private String useChkfake;

    @JsonProperty(value = "signature")
    private String signature;

    @JsonProperty(value = "verification")
    private String verification;

    @JsonProperty(value = "mKey")
    private String mKey;

    @JsonProperty(value = "currency")
    private String currency;

    @JsonProperty(value = "goodname")
    private String goodname;

    @JsonProperty(value = "buyername")
    private String buyername;

    @JsonProperty(value = "buyertel")
    private String buyertel;

    @JsonProperty(value = "buyeremail")
    private String buyeremail;

    @JsonIgnore
    @JsonProperty(value = "returnUrl")
    private String returnUrl;

    @JsonIgnore
    @JsonProperty(value = "closeUrl")
    private String closeUrl;

    @JsonIgnore
    @JsonProperty(value = "acceptmethod")
    private String acceptmethod;

    public static PgRequestInitRes toPgRequestInitRes(String mid, String oid, String price, String timestamp, String signature, String verification, String mKey,
                                                      String goodname, String buyername, String buyertel, String buyeremail) {
        return PgRequestInitRes.builder()
                .version("1.0")
                .gopaymethod("Card")
                .mid(mid)
                .oid(oid)
                .price(price)
                .timestamp(timestamp)
                .useChkfake("Y")
                .signature(signature)
                .verification(verification)
                .mKey(mKey)
                .currency("WON")
                .goodname(goodname)
                .buyername(buyername)
                .buyertel(buyertel)
                .buyeremail(buyeremail)
                .build();
    }
}