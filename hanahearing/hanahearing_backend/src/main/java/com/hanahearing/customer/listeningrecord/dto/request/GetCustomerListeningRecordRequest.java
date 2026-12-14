package com.hanahearing.customer.listeningrecord.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

/** 고객 청취기록 목록 조회 요청 */
@Data
public class GetCustomerListeningRecordRequest {

	@Schema(description = "기간 필터", example = "ALL", allowableValues = {"ALL", "MONTH", "TODAY"})
	private String filter = "ALL";
}
