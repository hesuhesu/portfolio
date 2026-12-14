package com.hanahearing.customer.dto.merge;


import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class CustomerDuplicateReq extends PaginationReq {

	@Schema(description = "담당 매장 ID")
	private Integer franchiseId;

	@Schema(description = "검색어 (고객이름, 전화번호)")
	private String keyword;


}
