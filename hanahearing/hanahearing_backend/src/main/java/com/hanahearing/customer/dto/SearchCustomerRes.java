package com.hanahearing.customer.dto;


import java.util.List;
import lombok.Data;

@Data
public class SearchCustomerRes {

	List<CustomerListRes> list;

	int totalCount;

}
