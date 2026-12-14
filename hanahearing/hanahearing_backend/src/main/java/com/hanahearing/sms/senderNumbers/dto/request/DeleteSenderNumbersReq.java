package com.hanahearing.sms.senderNumbers.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.Data;

@Data
@Schema(name = "sms 발신번호 삭제 req")
public class DeleteSenderNumbersReq {

	@Schema(description = "발신번호 리스트", example = "")
	@NotNull(message = "list는 null일 수 없습니다.")
	private List<Integer> senderNumbersIdList;
}
