package com.hanahearing.customer.dto.merge;

import java.util.List;
import lombok.Data;


@Data
public class CustomerDuplicateRes {


	private int totalCount;
	private List<CustomerDuplicateGroup> result;

}
