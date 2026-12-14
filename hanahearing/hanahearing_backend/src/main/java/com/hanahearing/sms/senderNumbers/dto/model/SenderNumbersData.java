package com.hanahearing.sms.senderNumbers.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
@Schema(name = "sms 발신번호 목록 item data")
public class SenderNumbersData {

	@Schema(description = "발신번호 데이터 ID")
	private Integer senderNumbersId;

	@Schema(description = "No.")
	private Integer index;

	@Schema(description = "센터명")
	private String centerName;

	@Schema(description = "연락처")
	private String phoneNumber;

	private String numberName;

	private Boolean defaultFlag;
}
