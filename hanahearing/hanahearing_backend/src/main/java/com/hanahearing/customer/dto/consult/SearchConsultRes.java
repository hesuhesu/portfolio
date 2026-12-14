package com.hanahearing.customer.dto.consult;


import com.hanahearing.domain.CustomerConsult;
import java.util.List;
import lombok.Data;

@Data
public class SearchConsultRes {

	List<CustomerConsult> list;

	private int totalCount;

}
