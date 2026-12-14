package com.hanahearing.customer.dto;


import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class ChargeListReq extends PaginationReq {

	@Schema(description = "담당 센터 ID")
	private Integer franchiseId;


}
