package com.hanahearing.account.postpaid.dto.response;


import java.util.List;
import lombok.Data;

@Data
public class SearchPostPaidRes {

	List<SearchPostPaidData> list;

	int totalCount;
	int totalAmount;

}
