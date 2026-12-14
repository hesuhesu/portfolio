package com.hanahearing.customer.dto.kioiha;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.Data;

/** K-IOI-HA 저장 요청 */
@Data
public class CustomerKIoiHaPutRequest {

	@Schema(description = "문항 1 (1~5)")
	@Min(1)
	@Max(5)
	private Short q1;

	@Schema(description = "문항 2 (1~5)")
	@Min(1)
	@Max(5)
	private Short q2;

	@Schema(description = "문항 3 (1~5)")
	@Min(1)
	@Max(5)
	private Short q3;

	@Schema(description = "문항 4 (1~5)")
	@Min(1)
	@Max(5)
	private Short q4;

	@Schema(description = "문항 5 (1~5)")
	@Min(1)
	@Max(5)
	private Short q5;

	@Schema(description = "문항 6 (1~5)")
	@Min(1)
	@Max(5)
	private Short q6;

	@Schema(description = "문항 7 (1~5)")
	@Min(1)
	@Max(5)
	private Short q7;
}
