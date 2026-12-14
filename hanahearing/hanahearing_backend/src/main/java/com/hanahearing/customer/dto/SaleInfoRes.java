package com.hanahearing.customer.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;

@Data
public class SaleInfoRes {

	@Schema(description = "판매 금액")
	private String salePrice;

	@Schema(description = "판매일")
	private LocalDate saleDate;

	@Schema(description = "보증일")
	private Integer warrantyPeriod;

}
