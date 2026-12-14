package com.hanahearing.account.postpaid.kginicis.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.hanahearing.domain.PostpaidPaymentInicis;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Data
@AllArgsConstructor
@Builder
public class PgPaymentApprovalRes {
    @Schema(description = "결과코드", example = "")
    private String resultCode; // 결과코드

    @Schema(description = "결과 메세지", example = "")
    private String resultMsg; // 결과 메세지

    @Schema(description = "거래번호", example = "")
    private String tid; // 거래번호

    @Schema(description = "상점 ID", example = "")
    private String mid; // 상점 ID

    @Schema(description = "MOID 주문번호", example = "")
    private String oid; // MOID 주문번호

    @Schema(description = "TotPrice 결제금액", example = "")
    private String totPrice; // TotPrice 결제금액

    @Schema(description = "상품명", example = "")
    private String goodName; // 상품명

    @Schema(description = "지불수단", example = "")
    private String payMethod; // 지불수단

    @Schema(description = "승인일자 [YYYYMMDD]", example = "")
    private String applDate; // 승인일자 [YYYYMMDD]

    @Schema(description = "승인시간 [hh24miss]", example = "")
    private String applTime; // 승인시간 [hh24miss]

    @Schema(description = "EventCode, 이벤트 코드, 카드 할부 및 행사 적용 코드", example = "")
    private String eventCode; // EventCode, 이벤트 코드, 카드 할부 및 행사 적용 코드

    @Schema(description = "구매자명", example = "")
    private String buyerName; // 구매자명

    @Schema(description = "구매자 휴대폰 번호", example = "")
    private String buyerTel; // 구매자 휴대폰 번호

    @Schema(description = "구매자 이메일 주소", example = "")
    private String buyerEmail; // 구매자 이메일 주소

    @Schema(description = "최종 이메일 주소", example = "")
    private String custEmail; // 최종 이메일 주소

    @Schema(description = "후입금 ID 리스트", example = "")
    private List<Long> postpaidIds;

    @Schema(description = "timestamp", example = "")
    private String timestamp;

    @Schema(description = "signature", example = "")
    private String signature;

    @Schema(description = "verification", example = "")
    private String verification;

    public static PgPaymentApprovalRes fromMap(Map<String, String> apiRes, List<Long> postpaidIds){
        return PgPaymentApprovalRes.builder()
                .resultCode(apiRes.get("resultCode"))
                .resultMsg(apiRes.get("resultMsg"))
                .tid((String) apiRes.get("tid"))
                .mid((String) apiRes.get("mid"))
                .oid((String) apiRes.get("MOID"))
                .totPrice((String) apiRes.get("TotPrice"))
                .goodName((String) apiRes.get("goodName"))
                .payMethod((String) apiRes.get("payMethod"))
                .applDate((String) apiRes.get("applDate"))
                .applTime((String) apiRes.get("applTime"))
                .eventCode((String) apiRes.get("EventCode"))
                .buyerName((String) apiRes.get("buyerName"))
                .buyerTel((String) apiRes.get("buyerTel"))
                .buyerEmail((String) apiRes.get("buyerEmail"))
                .custEmail((String) apiRes.get("custEmail"))
                .postpaidIds(postpaidIds)
                .build();
    }

    public static PgPaymentApprovalRes fromMap(Map<String, String> apiRes, List<Long> postpaidIds, String timestamp, String signature, String verification){
        return PgPaymentApprovalRes.builder()
                .resultCode(apiRes.get("resultCode"))
                .resultMsg(apiRes.get("resultMsg"))
                .tid((String) apiRes.get("tid"))
                .mid((String) apiRes.get("mid"))
                .oid((String) apiRes.get("MOID"))
                .totPrice((String) apiRes.get("TotPrice"))
                .goodName((String) apiRes.get("goodName"))
                .payMethod((String) apiRes.get("payMethod"))
                .applDate((String) apiRes.get("applDate"))
                .applTime((String) apiRes.get("applTime"))
                .eventCode((String) apiRes.get("EventCode"))
                .buyerName((String) apiRes.get("buyerName"))
                .buyerTel((String) apiRes.get("buyerTel"))
                .buyerEmail((String) apiRes.get("buyerEmail"))
                .custEmail((String) apiRes.get("custEmail"))
                .postpaidIds(postpaidIds)
                .timestamp(timestamp)
                .signature(signature)
                .verification(verification)
                .build();
    }

    public PostpaidPaymentInicis toEntity(){
        return PostpaidPaymentInicis.builder()
                .postpaidIds(getPostpaidIdsAsString(postpaidIds))
                .resultCode(this.resultCode)
                .resultMsg(this.resultMsg)
                .tid(this.tid)
                .oid(this.oid)
                .totPrice(this.totPrice)
                .goodName(this.goodName)
                .payMethod(this.payMethod)
                .applDate(this.applDate)
                .applTime(this.applTime)
                .eventCode(this.eventCode)
                .buyerName(this.buyerName)
                .buyerTel(this.buyerTel)
                .buyerEmail(this.buyerEmail)
                .custEmail(this.custEmail)
                .paidAt(LocalDateTime.parse(applDate + applTime, DateTimeFormatter.ofPattern("yyyyMMddHHmmss")))
                .amount(Long.parseLong(this.totPrice))
                .mid(this.mid)
                .build();
    }

    @JsonIgnore
    public String getPostpaidIdsAsString(List<Long> postpaidIds) {
        if (postpaidIds == null || postpaidIds.isEmpty()) {
            return "";
        }
        return postpaidIds.stream()
                .map(String::valueOf)
                .collect(Collectors.joining(","));
    }
}
