package com.hanahearing.sms.senderNumbers.dto.response;

import com.hanahearing.domain.SenderNumbers;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
@Schema(name = "sms 발신번호 상세 조회 res")
public class GetSenderNumbersRes {

	@Schema(description = "발신번호 ID", example = "")
	private Integer senderNumbersId;

	@Schema(description = "폰번호", example = "")
	private String phoneNumber;

	public static GetSenderNumbersRes fromEntity(SenderNumbers senderNumbers) {
		return GetSenderNumbersRes.builder()
				.phoneNumber(senderNumbers.getPhoneNumber())
				.senderNumbersId(senderNumbers.getSenderNumbersId())
				.build();
	}
}
