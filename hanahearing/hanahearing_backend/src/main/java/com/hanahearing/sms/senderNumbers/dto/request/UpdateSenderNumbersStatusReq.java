package com.hanahearing.sms.senderNumbers.dto.request;


import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class UpdateSenderNumbersStatusReq {

	@Schema(description = "발신번호 데이터 ID", example = "")
	@NotNull(message = "senderNumbersId는 null일 수 없습니다.")
	private Integer senderNumbersId;

	@Schema(description = "가맹점 id", example = "")
	@NotNull(message = "franchiseId는 필수입니다.")
	private Long franchiseId;

}
