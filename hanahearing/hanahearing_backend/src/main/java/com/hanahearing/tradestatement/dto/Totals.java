package com.hanahearing.tradestatement.dto;


import lombok.Data;

@Data
public class Totals {
	private Integer totalQuantity;
	private Long supplyTotal;
	private Long taxTotal;
	private Long amountTotal;


}
