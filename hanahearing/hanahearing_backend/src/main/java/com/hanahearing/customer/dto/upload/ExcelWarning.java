package com.hanahearing.customer.dto.upload;


import lombok.Data;

@Data
public class ExcelWarning {

	private int rowNo;        // 엑셀 행번호
	private String field;     // ex) RIGHT_HEARING_AID1
	private String message;   // ex) "존재하지 않는 보청기 모델: XXX"
	private String customerName;   // 고객 이름

}
