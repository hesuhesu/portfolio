package com.hanahearing.hqinvoicestatement.mapper;

import com.hanahearing.domain.HqInvoiceStatement;
import com.hanahearing.domain.HqInvoiceStatementItem;
import com.hanahearing.hqinvoicestatement.dto.HqInvoiceStatementListData;
import com.hanahearing.hqinvoicestatement.dto.SearchInvoiceReq;
import com.hanahearing.hqinvoicestatement.dto.UnpaidInvoiceRes;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface HqInvoiceStatementMapper {


	List<HqInvoiceStatementListData> getInvoiceStatementList(SearchInvoiceReq req);

	int getInvoiceStatementListCount(SearchInvoiceReq req);


	int insertInvoiceStatement(HqInvoiceStatement statement);

	int insertInvoiceStatementItems(List<HqInvoiceStatementItem> items);


	List<UnpaidInvoiceRes> selectUnpaidInvoicesForMonth(@Param("franchiseId") Long franchiseId,
			@Param("statementMonth") LocalDate statementMonth);


	List<HqInvoiceStatementItem> selectStatementItems(Long statementId);

	HqInvoiceStatement selectStatementHeader(Long statementId);

	HqInvoiceStatement existsStatementFor(@Param("franchiseId") Long franchiseId,
			@Param("statementMonth") LocalDate statementMonth);

	List<Long> selectActiveFranchiseIdsExcept9999();


	Integer deleteStatement(Long franchiseId, LocalDate statementMonth);

	void deleteStatementItem(Long hqInvoiceStatementId);
}

