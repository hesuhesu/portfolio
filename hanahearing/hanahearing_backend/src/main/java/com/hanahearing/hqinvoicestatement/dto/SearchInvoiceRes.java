package com.hanahearing.hqinvoicestatement.dto;


import java.util.List;
import lombok.Data;

@Data
public class SearchInvoiceRes {

	List<HqInvoiceStatementListData> list;

	int totalCount;

}
