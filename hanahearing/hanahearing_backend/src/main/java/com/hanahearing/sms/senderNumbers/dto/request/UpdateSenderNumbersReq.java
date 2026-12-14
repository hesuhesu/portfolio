package com.hanahearing.sms.senderNumbers.dto.request;

import com.hanahearing.domain.SenderNumbers;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
@Schema(name = "sms 발신번호 수정 req")
public class UpdateSenderNumbersReq {

	@Schema(description = "발신번호 데이터 ID", example = "")
	@NotNull(message = "senderNumbersId는 null일 수 없습니다.")
	private Integer senderNumbersId;

	@Schema(description = "폰 번호", example = "01012345678")
	@NotEmpty(message = "phoneNumber를 입력해주세요")
	private String phoneNumber;

	public SenderNumbers toEntity(SenderNumbers senderNumbers) {
		return SenderNumbers.builder()
				.senderNumbersId(this.senderNumbersId)
				.phoneNumber(this.phoneNumber)
				.franchiseId(senderNumbers.getFranchiseId())
				.createdAt(senderNumbers.getCreatedAt())
				.updatedAt(senderNumbers.getUpdatedAt())
				.isDeleted(senderNumbers.getIsDeleted())
				.deletedAt(senderNumbers.getDeletedAt())
				.build();
	}
}
