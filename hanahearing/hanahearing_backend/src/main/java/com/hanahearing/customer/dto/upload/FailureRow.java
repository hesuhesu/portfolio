package com.hanahearing.customer.dto.upload;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FailureRow {

	private Integer rowNo;       // 엑셀 행 번호
	private String  errorCode;   // CommonException 코드 등
	private String  message;     // 실패 사유
	private String  customerName; // (선택) 어떤 고객인지 바로 보기

}
