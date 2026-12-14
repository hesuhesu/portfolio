package com.hanahearing.exception.handler;

import com.hanahearing.common.valid.UserFranchiseAccess;
import com.hanahearing.exception.InicisApiException;
import com.hanahearing.exception.InvalidFormException;
import com.hanahearing.exception.UserAuthorizationException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.orders.dto.req.CreateOrdersReq;
import com.hanahearing.orders.kginicis.dto.req.PgCancelReq;
import com.hanahearing.orders.kginicis.dto.res.PgPartCancelRes;
import com.hanahearing.orders.kginicis.dto.res.PgWholeCancelRes;

import java.util.List;
import java.util.Map;

public class OrdersExceptionHandler {
    public static void validatePgApproveRes(Map<String, String> apiRes){
        if(apiRes == null){
            throw new InicisApiException(ExceptionCode.FAILED_INICIS_APPROVE_API_RESPONSE);
        }
    }

    public static void validatePgVoidRes(Map<String, String> apiRes){
        if(apiRes == null){
            throw new InicisApiException(ExceptionCode.FAILED_INICIS_APPROVE_API_RESPONSE);
        }
    }

    public static void validatePgWholeCancelRes(PgWholeCancelRes apiRes){
        if(apiRes == null){
            throw new InicisApiException(ExceptionCode.FAILED_INICIS_CANCEL_API_RESPONSE);
        }
    }

    public static void validatePgPartCancelRes(PgPartCancelRes apiRes){
        if(apiRes == null){
            throw new InicisApiException(ExceptionCode.FAILED_INICIS_CANCEL_API_RESPONSE);
        }
    }

    public static void validatePartPgCancelReq(PgCancelReq req){
        if(req.getIsWhole()){
            throw new InvalidFormException("isWhole");
        }
    }

    public static void validateWholePgCancelReq(PgCancelReq req){
        if(!req.getIsWhole()){
            throw new InvalidFormException("isWhole");
        }
    }

    // NOTE : 해당 유저가 해당 가맹점에 속해 있는 지 검사
    public static void validateAuthorizationAboutOrders(List<Integer> franchiseIdList, Integer franchiseId){
        if(!UserFranchiseAccess.canAccessFranchise(franchiseIdList, franchiseId)){
            throw new UserAuthorizationException("해당 가맹점에 속한 유저가 아니므로 주문");
        }
    }

    // NOTE : 상품목록에 타입이 다른 상품이 섞여 있지 않은 지 검사
    public static void validateOrdersOfProductType(CreateOrdersReq req){
        int typeFlag = 1; // NOTE : 보청기는 1, 보청기 이외는 2

        for(int i = 0; i < req.getOrdersItemReqList().size(); i++){
            CreateOrdersReq.OrdersItemReq ordersItemReq = req.getOrdersItemReqList().get(i);
            if(i == 0){
                typeFlag = classifyProductTypeToNumber(ordersItemReq);
            }else{
                int thisTypeFlag = classifyProductTypeToNumber(ordersItemReq);
                if(thisTypeFlag != typeFlag){
                    throw new InvalidFormException("영세 / 과세 기준에 의거, ", "보청기와 나머지는 각각 따로 주문 가능합니다.");
                }
            }
        }
    }

    private static int classifyProductTypeToNumber(CreateOrdersReq.OrdersItemReq ordersItemReq){
        if(ordersItemReq.getCategoryId() == 1){
            return 1;
        }else{
            return 2;
        }
    }

}

