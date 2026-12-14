package com.hanahearing.taxinvoice.mapper;

import com.hanahearing.domain.BarobillTaxInvoiceList;
import com.hanahearing.domain.FranchiseBarobill;
import com.hanahearing.domain.Orders;
import com.hanahearing.taxinvoice.dto.BarobillInfoRes;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;


@Mapper
public interface TaxInvoiceMapper {

//	select
	FranchiseBarobill getBrobillInfoFromFranchise(int franchiseId);

	/** 바로빌 정보가 등록된 가맹점 전체 목록 (전체 조회 시 사용) */
	List<FranchiseBarobill> selectAllBarobillFranchises();

	List<Orders> findOrdersBetweenDates(LocalDate fromDate, LocalDate toDate);

	int getTaxIssueDate();

	/** 목록 캐시: 날짜 제외 전체 건수 (API 전체 건수와 sync 비교용) */
	int countTaxInvoiceListCacheTotal(@Param("barobillCorpNum") String barobillCorpNum,
			@Param("listType") int listType,
			@Param("invoiceeCorpName") String invoiceeCorpName);

	/** 목록 캐시: 기간별 건수 (UI 표시용) */
	int countTaxInvoiceListCache(@Param("barobillCorpNum") String barobillCorpNum,
			@Param("listType") int listType,
			@Param("startDt") String startDt,
			@Param("endDt") String endDt,
			@Param("invoiceeCorpName") String invoiceeCorpName);

	/** 목록 캐시: 기간/타입/상호 조건 조회 (정렬·페이지네이션) */
	List<BarobillTaxInvoiceList> selectTaxInvoiceListCache(@Param("barobillCorpNum") String barobillCorpNum,
			@Param("listType") int listType,
			@Param("startDt") String startDt,
			@Param("endDt") String endDt,
			@Param("invoiceeCorpName") String invoiceeCorpName,
			@Param("offset") int offset,
			@Param("limit") int limit,
			@Param("orderBy") String orderBy);

	/** 목록 캐시: upsert (한 건) */
	void upsertTaxInvoiceListCache(BarobillTaxInvoiceList row);

	/** 목록 캐시: 해당 기간 중 mgtKey가 목록에 없는 행만 삭제. mgtKeys 비었으면 기간 내 전부 삭제 */
	void deleteTaxInvoiceListCacheByPeriodExceptMgtKeys(@Param("barobillCorpNum") String barobillCorpNum,
			@Param("listType") int listType,
			@Param("startDt") String startDt,
			@Param("endDt") String endDt,
			@Param("mgtKeys") List<String> mgtKeys);


//	update

	void updateCorpNoFromFranchise(String barobillCorpNum, int franchiseId);

}
