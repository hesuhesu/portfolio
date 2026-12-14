package com.hanahearing.hqinvoice.dto;


import java.util.List;
import lombok.Data;

@Data
public class SearchHqInvoiceRes {

	List<HqInvoiceListRes> list;

	int totalCount;

}
