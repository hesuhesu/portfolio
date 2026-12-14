package com.hanahearing.exception.handler;

import com.hanahearing.exception.InicisApiException;
import com.hanahearing.exception.enums.ExceptionCode;

import java.util.Map;

public class PostpaidExceptionHandler {
    public static void validatePgApproveRes(Map<String, String> apiRes){
        if(apiRes == null){
            throw new InicisApiException(ExceptionCode.FAILED_INICIS_APPROVE_API_RESPONSE);
        }

        if(!apiRes.get("resultCode").equals("0000")){
            throw new InicisApiException(ExceptionCode.FAILED_INICIS_APPROVE_API_RESPONSE, apiRes.get("resultCode"), apiRes.get("resultMsg"));
        }
    }

    public static void validatePgVoidRes(Map<String, String> apiRes){
        if(apiRes == null){
            throw new InicisApiException(ExceptionCode.FAILED_INICIS_APPROVE_API_RESPONSE);
        }
    }
    
}
