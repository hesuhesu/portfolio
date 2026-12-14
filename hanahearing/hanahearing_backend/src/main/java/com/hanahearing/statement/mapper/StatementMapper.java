package com.hanahearing.statement.mapper;

import com.hanahearing.domain.TransactionStatement;
import com.hanahearing.domain.TransactionStatementBasic;
import com.hanahearing.domain.TransactionStatementHeader;
import com.hanahearing.statement.dto.TransactionStatementSimpleData;
import com.hanahearing.statement.dto.SearchStatementHeaderData;
import com.hanahearing.statement.dto.TransactionStatementPartData;
import com.hanahearing.statement.dto.req.FindTransactionStatementReq;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface StatementMapper {
    /*
        거래명세서 CRUD
        */
    // 년, 월, 가맹점ID로 거래명세서 데이터 조회
    TransactionStatementHeader getTransactionStatementHeaderByYearAndMonthAndFranchiseId(SearchStatementHeaderData data);
    // 거래명세서 월별 데이터 생성
    void createTransactionStatementHeader(TransactionStatementHeader transactionStatementHeader);
    // 거래명세서 개별 데이터 생성
    void createTransactionStatement(TransactionStatement transactionStatement);
    // 월별 거래명세서 ID로 월별 거래명세서 조회
    TransactionStatementHeader getTransactionStatementHeaderById(Integer transactionStatementHeaderId);
    // ID로 월별 거래명세서 데이터 조회
    TransactionStatementBasic getTransactionStatementBasicById(Integer transactionStatementBasicId);
    // 월별 거래명세서 ID로 조회전용 객체로 개별 데이터 조회
    List<TransactionStatementPartData> getTransactionStatementPartDataByTransactionStatementHeaderId(Integer transactionStatementHeaderId);
    // 목록 조회용 데이터 조회
    List<TransactionStatementSimpleData> findTransactionStatementSimpleDataList(FindTransactionStatementReq req);
    // 목록 조회용 데이터 totalCount 조회
    int findTransactionStatementSimpleDataListCount(FindTransactionStatementReq req);

    /*
        거래명세서 CRUD
        */

}
