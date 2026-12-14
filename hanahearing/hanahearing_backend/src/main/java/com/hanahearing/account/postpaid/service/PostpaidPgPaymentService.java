package com.hanahearing.account.postpaid.service;

import com.hanahearing.account.postpaid.mapper.PostpaidMapper;
import com.hanahearing.domain.PaymentCancelFailLog;
import com.hanahearing.domain.PostpaidPaymentInicis;
import com.hanahearing.account.postpaid.kginicis.dto.res.PgPaymentApprovalRes;
import com.hanahearing.account.postpaid.kginicis.dto.res.PgPaymentVoidRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class PostpaidPgPaymentService {
    private final PostpaidMapper postpaidMapper;

    @Transactional
    public void createPostpaidPaymentInicis(PgPaymentApprovalRes pgPaymentApprovalRes){
        PostpaidPaymentInicis postpaidPaymentInicis = pgPaymentApprovalRes.toEntity();
        postpaidMapper.createPostpaidPaymentInicis(postpaidPaymentInicis);
    }

    // 후결제의 경우 결제 취소는 없음. 결제 플로우에서 에러 발생 시 처리 하는 용도
    @Transactional
    public void createPaymentCancelFailLog(PgPaymentVoidRes pgPaymentVoidRes, String totPrice){
        if(!pgPaymentVoidRes.getResultCode().equals("0000")){
            PaymentCancelFailLog paymentCancelFailLog = pgPaymentVoidRes.toEntity(totPrice);
            postpaidMapper.createPaymentCancelFailLog(paymentCancelFailLog);
        }
    }
}
