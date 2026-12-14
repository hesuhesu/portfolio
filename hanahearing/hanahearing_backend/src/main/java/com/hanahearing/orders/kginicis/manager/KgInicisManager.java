package com.hanahearing.orders.kginicis.manager;

import com.hanahearing.common.MailSendManager;
import com.hanahearing.domain.OrdersPaymentInicis;
import com.hanahearing.domain.User;
import com.hanahearing.exception.InicisApiException;
import com.hanahearing.exception.InicisModuleException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.orders.kginicis.dto.req.*;
import com.hanahearing.orders.kginicis.dto.res.*;
import com.hanahearing.orders.mapper.OrdersMapper;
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
import java.util.Map;

import static com.hanahearing.common.utils.ParsingUtils.extractOrdersId;
import static com.hanahearing.common.utils.ParsingUtils.toJsonString;
import static com.hanahearing.exception.handler.OrdersExceptionHandler.*;

@Component
@RequiredArgsConstructor
public class KgInicisManager {

    private final WebClient webClient;
    private final MailSendManager mailSendManager;
    private final OrdersMapper ordersMapper;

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
            orderNumber = "ORD" + "-" + timestamp + "-" + req.getOrdersId();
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
        Long ordersId = extractOrdersId(orderNumber);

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

//        Map<String, String> apiReq = new HashMap<>();
//        apiReq.put("mid", mid); // 필수
//        apiReq.put("authToken", authToken); // 필수
//        apiReq.put("timestamp", timestamp); // 필수
//        apiReq.put("signature", signature); // 필수
//        apiReq.put("verification", verification); // 필수
//        apiReq.put("charset", charset); // 필수 default=UTF-8
//        apiReq.put("format", format); // 필수

        MultiValueMap<String, String> apiReq = new LinkedMultiValueMap<>();
        apiReq.add("mid", mid); // 필수
        apiReq.add("authToken", authToken); // 필수
        apiReq.add("timestamp", timestamp); // 필수
        apiReq.add("signature", signature); // 필수
        apiReq.add("verification", verification); // 필수
        apiReq.add("charset", charset); // 필수 default=UTF-8
        apiReq.add("format", format); // 필수

        Map<String, String> apiRes = new HashMap<>();

//        try{
//            apiRes = webClient.post()
//                    .uri(authUrl)
//                    .contentType(MediaType.APPLICATION_FORM_URLENCODED)
//                    .bodyValue(apiReq)
//                    .retrieve()
//                    .bodyToMono(new ParameterizedTypeReference<Map<String, String>>() {})
//                    .doOnNext(response -> System.out.println("Response: " + response))
//                    .doOnError(error -> System.out.println("Error: " + error))
//                    .block();
//        }catch (Exception e){
//            throw new InicisApiException(ExceptionCode.FAILED_INICIS_APPROVE_API_REQUEST);
//        }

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

//            // 예외 로그를 메일로 전송
//            mailSendManager.sendErrorLog("", errorLog);

            // 예외 다시 던지기
            throw new InicisApiException(ExceptionCode.FAILED_INICIS_APPROVE_API_REQUEST);
        }

        validatePgApproveRes(apiRes);

        return PgPaymentApprovalRes.fromMap(apiRes, ordersId, timestamp, signature, verification);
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

//        Map<String, String> apiReq = new HashMap<>();
//        apiReq.put("mid", mid);
//        apiReq.put("authToken", authToken);
//        apiReq.put("timestamp", timestamp);
//        apiReq.put("signature", signature);
//        apiReq.put("verification", verification);
//        apiReq.put("charset", charset);
//        apiReq.put("format", format);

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

    public PgWholeCancelRes requestPgPaymentCancelWhole(PgCancelReq req, OrdersPaymentInicis ordersPaymentInicis){

        String cancelUrl = KGInicisComponent.GetKgWholeCancelUrl();

        String mid = KGInicisComponent.GetMid(); // 상점 ID
        String type = "refund"; // refund 고정
        String timestamp = "";

        try{
            timestamp = SignatureUtil.getTimestamp();
        } catch (Exception e){
            throw new InicisModuleException();
        }

        String clientIp = KGInicisComponent.GetKgServerUrl();
        String hashData = "";

        PgWholeCancelReq.PgWholeCancelData data = new PgWholeCancelReq.PgWholeCancelData(ordersPaymentInicis.getTid(), req.getReason());

        Map<String, String> imttdMap = new HashMap<>();
        imttdMap.put("INIAPIKey", KGInicisComponent.GetKgAccessKey()); // FIXME : ?? 정확히 모르겠음
        imttdMap.put("mid", mid);
        imttdMap.put("type", type);
        imttdMap.put("timestamp", timestamp);
        imttdMap.put("data", toJsonString(data)); // FIXME : ?? 이 부분도 애매함

        try{
            hashData = SignatureUtil.makeSignature(imttdMap);
        } catch (Exception e){
            throw new InicisModuleException();
        }

        PgWholeCancelReq apiReq = new PgWholeCancelReq(mid, type, timestamp, clientIp, hashData, data);

        PgWholeCancelRes apiRes = null;

        try{
            apiRes = webClient.post()
                    .uri(cancelUrl)
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(apiReq)
                    .retrieve()
                    .bodyToMono(PgWholeCancelRes.class)
                    .doOnNext(response -> System.out.println("Response: " + response))
                    .doOnError(error -> System.out.println("Error: " + error))
                    .block();
        }catch (Exception e){
            throw new InicisApiException(ExceptionCode.FAILED_INICIS_CANCEL_API_REQUEST);
        }

        validatePgWholeCancelRes(apiRes);

        return apiRes;
    }

    public PgPartCancelRes requestPgPaymentCancelPart(PgCancelReq req, OrdersPaymentInicis ordersPaymentInicis){
        String cancelUrl = KGInicisComponent.GetKgPartCancelUrl();

        String mid = KGInicisComponent.GetMid(); // 상점 ID
        String type = "partialRefund"; // 요청서비스 ["partialRefund" 고정]
        String timestamp = "";

        try{
            timestamp = SignatureUtil.getTimestamp();
        } catch (Exception e){
            throw new InicisModuleException();
        }

        String clientIp = KGInicisComponent.GetKgServerUrl();
        String hashData = "";

        PgPartCancelReq.PgPartCancelData data = new PgPartCancelReq.PgPartCancelData(ordersPaymentInicis.getTid(), ordersPaymentInicis.getMid(), String.valueOf(req.getPrice()),
                String.valueOf(ordersPaymentInicis.getAmount() - req.getPrice()), "WON", "0", "0");

        Map<String, String> imttdMap = new HashMap<>();
        imttdMap.put("INIAPIKey", KGInicisComponent.GetKgAccessKey()); // FIXME : ?? 정확히 모르겠음
        imttdMap.put("mid", mid);
        imttdMap.put("type", type);
        imttdMap.put("timestamp", timestamp);
        imttdMap.put("data", toJsonString(data)); // FIXME : ?? 이 부분도 애매함

        try{
            hashData = SignatureUtil.makeSignature(imttdMap);
        } catch (Exception e){
            throw new InicisModuleException();
        }

        PgPartCancelReq apiReq = new PgPartCancelReq(mid, type, timestamp, clientIp, hashData, data);

        PgPartCancelRes apiRes = null;

        try{
            apiRes = webClient.post()
                    .uri(cancelUrl)
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(apiReq)
                    .retrieve()
                    .bodyToMono(PgPartCancelRes.class)
                    .doOnNext(response -> System.out.println("Response: " + response))
                    .doOnError(error -> System.out.println("Error: " + error))
                    .block();
        }catch (Exception e){
            throw new InicisApiException(ExceptionCode.FAILED_INICIS_CANCEL_API_REQUEST);
        }

        validatePgPartCancelRes(apiRes);

        return apiRes;
    }

}
