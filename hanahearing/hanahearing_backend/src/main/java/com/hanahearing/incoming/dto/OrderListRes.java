package com.hanahearing.incoming.dto;


import java.util.List;
import lombok.Data;

@Data
public class OrderListRes {

	List<OrderListSearchRes> list;

	int totalCount;

}
