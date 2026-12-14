package com.hanahearing.sms.senderNumbers.dto.request;

import com.hanahearing.domain.SenderNumbers;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

@Data
@Schema(name = "sms 발신번호 생성 req")
public class CreateSenderNumbersReq {

	@Schema(description = "핸드폰 번호", example = "01012345678")
	@NotEmpty(message = "폰번호는 null일 수 없습니다.")
	private String phoneNumber;

	@Schema(description = "이름", example = "테스트")
	private String numberName;

	public SenderNumbers toEntity(int franchiseId) {
		return SenderNumbers.builder()
				.phoneNumber(this.phoneNumber)
				.numberName(this.numberName)
				.franchiseId(franchiseId)
				.build();
	}
}
