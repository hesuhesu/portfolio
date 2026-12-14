package com.hanahearing.customer.dto;


import lombok.Data;

@Data
public class DuplicateCustomerRes {

	private Integer customerId;

	private String name;

	private String birth;

	private String phoneNumber;

}
