package com.hanahearing.orders.service;

import com.hanahearing.domain.OrdersPaymentInicis;
import com.hanahearing.domain.PaymentCancelFailLog;
import com.hanahearing.domain.PgCancelLog;
import com.hanahearing.orders.kginicis.dto.res.PgPartCancelRes;
import com.hanahearing.orders.kginicis.dto.res.PgPaymentApprovalRes;
import com.hanahearing.orders.kginicis.dto.res.PgPaymentVoidRes;
import com.hanahearing.orders.kginicis.dto.res.PgWholeCancelRes;
import com.hanahearing.orders.mapper.OrdersMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class PgPaymentService {
    private final OrdersMapper ordersMapper;

    @Transactional
    public void createOrdersPaymentInicis(PgPaymentApprovalRes pgPaymentApprovalRes){
        OrdersPaymentInicis ordersPaymentInicis = pgPaymentApprovalRes.toEntity();
        ordersMapper.createOrdersPaymentInicis(ordersPaymentInicis);
    }

    @Transactional
    public void createPaymentCancelFailLog(PgPaymentVoidRes pgPaymentVoidRes, String totPrice){
        if(!pgPaymentVoidRes.getResultCode().equals("0000")){
            PaymentCancelFailLog paymentCancelFailLog = pgPaymentVoidRes.toEntity(totPrice);
            ordersMapper.createPaymentCancelFailLog(paymentCancelFailLog);
        }
    }

    @Transactional
    public Long createPgCancelLogByWholeRes(OrdersPaymentInicis ordersPaymentInicis, PgWholeCancelRes pgWholeCancelRes){
        PgCancelLog pgCancelLog = pgWholeCancelRes.toEntity(ordersPaymentInicis.getOrdersId(), ordersPaymentInicis.getTid());
        ordersMapper.createPgCancelLogOfWType(pgCancelLog);
        return pgCancelLog.getPgCancelLogId();
    }

    @Transactional
    public Long createPgCancelLogByPartRes(OrdersPaymentInicis ordersPaymentInicis, PgPartCancelRes pgPartCancelRes){
        PgCancelLog pgCancelLog = pgPartCancelRes.toEntity(ordersPaymentInicis.getOrdersId(), ordersPaymentInicis.getTid());
        ordersMapper.createPgCancelLogOfPType(pgCancelLog);
        return pgCancelLog.getPgCancelLogId();
    }
}
