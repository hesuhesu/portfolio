package com.hanahearing.incoming.dto;


import com.hanahearing.common.PaginationReq;
import lombok.Data;

@Data
public class IncomingHistoryReq extends PaginationReq {

	private int franchiseId;

	private int productId;


}
