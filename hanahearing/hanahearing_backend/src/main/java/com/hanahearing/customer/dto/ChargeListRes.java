package com.hanahearing.customer.dto;


import java.util.List;
import lombok.Data;

@Data
public class ChargeListRes {

	List<ChargeRes> list;

	int totalCount;

}
