package com.hanahearing.customer.dto.kaphab;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.Data;

/** Form A 저장 요청 — 스냅샷은 서버가 최초 INSERT 시만 채움 */
@Data
public class CustomerKAphabFormAPutRequest {

	@Schema(description = "보청기 착용 여부 — null 허용, AUTO 완료는 false + 문항 전부일 때만")
	private Boolean hearingAidWearing;

	@Min(1)
	@Max(7)
	private Short q1;
	@Min(1)
	@Max(7)
	private Short q2;
	@Min(1)
	@Max(7)
	private Short q3;
	@Min(1)
	@Max(7)
	private Short q4;
	@Min(1)
	@Max(7)
	private Short q5;
	@Min(1)
	@Max(7)
	private Short q6;
	@Min(1)
	@Max(7)
	private Short q7;
	@Min(1)
	@Max(7)
	private Short q8;
	@Min(1)
	@Max(7)
	private Short q9;
	@Min(1)
	@Max(7)
	private Short q10;
}
