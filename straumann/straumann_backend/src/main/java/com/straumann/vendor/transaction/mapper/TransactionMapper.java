package com.straumann.vendor.transaction.mapper;

import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.vendor.transaction.dto.req.*;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDateTime;
import java.util.List;

@Mapper
public interface TransactionMapper {
    void insertBalanceList(@Param("list") List<InsertBalanceReq> insertBalanceReqList);
    void insertPaymentHistoryList(@Param("list") List<InsertPaymentHistoryReq> insertPaymentHistoryReqList);
    void insertSaleHistoryList(@Param("list") List<InsertSaleHistoryReq> insertSaleHistoryReqList);
    List<TransactionHistoryRow> getTransactionHistory(
            @Param("user") LoginRes user,
            @Param("code") String code,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate,
            @Param("balanceStart") LocalDateTime balanceStart,
            @Param("balanceEnd") LocalDateTime balanceEnd
    );

    long countTransactionHistory(
            @Param("code") String code,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate,
            @Param("balanceStart") LocalDateTime balanceStart,
            @Param("balanceEnd") LocalDateTime balanceEnd
    );

    int deleteTransactionHistory(@Param("req") DeleteTransactionHistoryReq req);

    int deleteTransactionHistoryPerIdentifyKey(@Param("req") DeleteTransactionHistoryPerIdentifyKey req);
}
