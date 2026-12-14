package com.hanahearing.customer.dto.upload;


import lombok.Data;

@Data
public class ExcelRowError {

	private int rowNo;
	private String field;    // "FRANCHISE", "CHARGE" 등
	private String message;  // "존재하지 않는 가맹점명: xxx"
	private String customerName; // 선택 (이름이 있으면 넣기)


	public ExcelRowError(int rowNo, String field, String message, String customerName) {
		this.rowNo = rowNo;
		this.field = field;
		this.message = message;
		this.customerName = customerName;
	}
}
