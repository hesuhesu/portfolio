package com.hanahearing.tradestatement.mapper;

import com.hanahearing.domain.TradeStatement;
import com.hanahearing.domain.TradeStatementLine;
import com.hanahearing.domain.TransactionStatementBasic;
import com.hanahearing.tradestatement.dto.SearchTradeStatementReq;
import com.hanahearing.tradestatement.dto.Totals;
import com.hanahearing.tradestatement.dto.TradeStatementListData;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;


@Mapper
public interface TradeStatementMapper {


	// ===== 헤더 =====
	TradeStatement selectByFranchiseAndMonth(@Param("franchiseId") Long franchiseId,
			@Param("statementMonth") LocalDate statementMonth);

	TradeStatement getTradeStatementDataById(@Param("tradeStatementId") Long tradeStatementId);

	String getTradeStatementTitleById(@Param("tradeStatementId") Long tradeStatementId);

	int insertHeader(TradeStatement ts);

	int markIssued(@Param("tradeStatementId") Long tradeStatementId);

	int updateHeaderTotals(@Param("tradeStatementId") Long tradeStatementId,
			@Param("totalQuantity") Integer totalQuantity,
			@Param("supplyTotal") Long supplyTotal,
			@Param("taxTotal") Long taxTotal,
			@Param("amountTotal") Long amountTotal);

	// ===== 라인 =====
	int insertLine(TradeStatementLine line);

	Totals sumByStatementId(@Param("tradeStatementId") Long tradeStatementId);

	TradeStatementLine findBySource(@Param("sourceType") String sourceTypeCode,
			@Param("sourceId") Long sourceId);

	List<TradeStatementLine> findLinesByStatementId(@Param("tradeStatementId") Long tradeStatementId);

	// 원본 라인 직접 수정(같은 월)
	int updateLineBySource(TradeStatementLine line);

	// 원본 라인 삭제(같은 월)
	int deleteLineBySource(@Param("sourceType") String sourceType,
			@Param("sourceId") Long sourceId, @Param("sourceItemId") Long sourceItemId);

	// 라인을 다른 헤더(=다른 월/가맹점)로 이동 + 내용 갱신(월 변경/가맹점 변경)
	int reassignLineToHeader(TradeStatementLine line); // trade_statement_id, line_date 등 포함

	// 특정 source 라인의 현재 trade_statement_id 조회(합계 재빌드용)
	Long getStatementIdBySource(@Param("sourceType") String sourceType,
			@Param("sourceId") Long sourceId);

//	조회용

	//	본부(공급자) 정보
	TransactionStatementBasic getTransactionStatementBasicInfo();

	List<TradeStatementListData> getTradeStatementList(SearchTradeStatementReq req);

	int getTradeStatementListCount(SearchTradeStatementReq req);


	void issuedTradeStatement(@Param("tradeStatementId") Long tradeStatementId);


	Integer issueTaxInvoiceTradeStatementCancel(Long tradeStatementId);
}
