package com.hanahearing.customer.dto.consult;


import com.hanahearing.common.PaginationReq;
import lombok.Data;

@Data
public class SearchConsultReq extends PaginationReq {

	private Long customerId;

}
