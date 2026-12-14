package com.hanahearing.incoming.dto;


import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class OrderListReq extends PaginationReq {

	@Schema(description = "주문 고유 코드")
	private String orderCode;

	@Schema(description = "가맹점 id")
	private int franchiseId;


}
