package com.hanahearing.account.postpaid.kginicis.manager;

import com.hanahearing.account.postpaid.kginicis.dto.req.*;
import com.hanahearing.account.postpaid.kginicis.dto.res.*;
import com.hanahearing.account.postpaid.mapper.PostpaidMapper;
import com.hanahearing.common.MailSendManager;
import com.hanahearing.domain.User;
import com.hanahearing.exception.InicisApiException;
import com.hanahearing.exception.InicisModuleException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.orders.kginicis.manager.KGInicisComponent;
import com.inicis.std.util.SignatureUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.reactive.function.BodyInserters;
import org.springframework.web.reactive.function.client.WebClient;

import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static com.hanahearing.common.utils.ParsingUtils.*;
import static com.hanahearing.exception.handler.PostpaidExceptionHandler.*;

@Component
@RequiredArgsConstructor
public class PostpaidKgInicisManager {

    private final WebClient webClient;
    private final MailSendManager mailSendManager;
    private final PostpaidMapper postpaidMapper;

    public PgRequestInitRes InitializePgRequest(User user, PgRequestInitReq req){
        Map<String, String> resultMap = new HashMap<>();

        String mid = KGInicisComponent.GetMid();
        String signKey = KGInicisComponent.GetSignKey();

        String mKey = "";
        String timestamp = "";
        String orderNumber = "";

        try{
            mKey = SignatureUtil.hash(signKey, "SHA-256");
            timestamp = SignatureUtil.getTimestamp();
            String joinedIds = req.getPostPaidIdList().stream()
                    .map(String::valueOf)
                    .collect(Collectors.joining("_"));
            orderNumber = "PSP" + "-" + timestamp + "-" + joinedIds;
        } catch (Exception e){
            throw new InicisModuleException();
        }

        String price = req.getPrice();

        Map<String, String> optMap = new HashMap<>(); // oid, price, timestamp
        optMap.put("oid", orderNumber);
        optMap.put("price", price);
        optMap.put("timestamp", timestamp);

        String signature = "";
        try{
             signature = SignatureUtil.makeSignature(optMap);
        } catch (Exception e){
            throw new InicisModuleException();
        }

        // oid, price, signKey, timestamp
        Map<String, String> opstMap = new HashMap<>(optMap);
        opstMap.put("signKey", signKey);

        String verification = "";
        try{
            verification = SignatureUtil.makeSignature(opstMap);
        } catch (Exception e){
            throw new InicisModuleException();
        }

        return PgRequestInitRes.toPgRequestInitRes(mid, orderNumber, price, timestamp, signature, verification, mKey, req.getGoodname(), user.getName(), user.getMobilePhone(), user.getEmail());
    }

    public PgPaymentApprovalRes requestPgPaymentApproval(PgPaymentApprovalReq req){
        if(!"0000".equals(req.getResultCode())){
            throw new InicisApiException(ExceptionCode.FAILED_INICIS_PAYMENT_API_RESPONSE, req.getResultCode(), req.getResultMsg());
        }

        String mid = req.getMid();
        String timestamp = "";
        try{
            timestamp = SignatureUtil.getTimestamp();
        } catch (Exception e){
            throw new InicisModuleException();
        }

        String charset = req.getCharset();
        String format = "JSON";

        String authToken = req.getAuthToken();
        String authUrl = req.getAuthUrl();
        String netCancelUrl = req.getNetCancelUrl();
        String merchantData = req.getMerchantData();

        String idcName = req.getIdcName();

        String orderNumber = req.getOrderNumber();
        List<Long> postpaidIds = extractPostpaidIds(orderNumber);

        String signature = "";
        Map<String, String> atMap = new HashMap<>(); // authToken, timestamp
        atMap.put("authToken", authToken);
        atMap.put("timestamp", timestamp);

        try{
            signature = SignatureUtil.makeSignature(atMap);
        } catch (Exception e){
            throw new InicisModuleException();
        }

        String signKey = KGInicisComponent.GetSignKey();

        String verification = "";
        Map<String, String> astMap = new HashMap<>(atMap); // authToken, singKey, timestamp
        astMap.put("signKey", signKey);
        try{
            verification = SignatureUtil.makeSignature(astMap);
        } catch (Exception e){
            throw new InicisModuleException();
        }

        MultiValueMap<String, String> apiReq = new LinkedMultiValueMap<>();
        apiReq.add("mid", mid); // 필수
        apiReq.add("authToken", authToken); // 필수
        apiReq.add("timestamp", timestamp); // 필수
        apiReq.add("signature", signature); // 필수
        apiReq.add("verification", verification); // 필수
        apiReq.add("charset", charset); // 필수 default=UTF-8
        apiReq.add("format", format); // 필수

        Map<String, String> apiRes = new HashMap<>();

        try {
            apiRes = webClient.post()
                    .uri(authUrl)
                    .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                    .body(BodyInserters.fromFormData(apiReq))
                    .retrieve()
                    .bodyToMono(new ParameterizedTypeReference<Map<String, String>>() {})
                    .doOnNext(response -> System.out.println("Response: " + response))
                    .block();
        } catch (Exception e) {
            StringWriter sw = new StringWriter();
            e.printStackTrace(new PrintWriter(sw));
            String errorLog = sw.toString();

            // 예외 로그를 메일로 전송
//            mailSendManager.sendErrorLog("", errorLog);

            // 예외 다시 던지기
            throw new InicisApiException(ExceptionCode.FAILED_INICIS_APPROVE_API_REQUEST);
        }

        validatePgApproveRes(apiRes);

        return PgPaymentApprovalRes.fromMap(apiRes, postpaidIds, timestamp, signature, verification);
    }

    public PgPaymentVoidRes requestPgPaymentVoid(PgPaymentApprovalReq req, PgPaymentApprovalRes res){
        String netCancelUrl = req.getNetCancelUrl();

        String mid = req.getMid();
        String authToken = req.getAuthToken();
        String timestamp = res.getTimestamp();
        String signature = res.getSignature();
        String verification = res.getVerification();
        String charset = req.getCharset();
        String format = "JSON";

        MultiValueMap<String, String> apiReq = new LinkedMultiValueMap<>();
        apiReq.add("mid", mid);
        apiReq.add("authToken", authToken);
        apiReq.add("timestamp", timestamp);
        apiReq.add("signature", signature);
        apiReq.add("verification", verification);
        apiReq.add("charset", charset);
        apiReq.add("format", format);

        Map<String, String> apiRes = new HashMap<>();

        try{
            apiRes = webClient.post()
                    .uri(netCancelUrl)
                    .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                    .body(BodyInserters.fromFormData(apiReq))
                    .retrieve()
                    .bodyToMono(new ParameterizedTypeReference<Map<String, String>>() {})
                    .doOnNext(response -> System.out.println("Response: " + response))
                    .doOnError(error -> System.out.println("Error: " + error))
                    .block();
        }catch (Exception e){
            throw new InicisApiException(ExceptionCode.FAILED_INICIS_VOID_API_REQUEST);
        }

        validatePgVoidRes(apiRes);

        return PgPaymentVoidRes.fromMap(apiRes);
    }

}
