package com.hanahearing.product.dto.request;


import com.hanahearing.common.PaginationReq;
import lombok.Data;

@Data
public class SaleHistoryReq extends PaginationReq {

	private int franchiseId;

	private int productId;


}
