package com.hanahearing.customer.dto.merge;


import java.util.List;
import lombok.Data;

@Data
public class CustomerDuplicateGroup {



		private String groupKey;
		private List<CustomerDuplicateInfoRes> customers;


}
