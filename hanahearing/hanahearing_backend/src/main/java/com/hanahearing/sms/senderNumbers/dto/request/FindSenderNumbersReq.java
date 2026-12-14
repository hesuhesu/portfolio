package com.hanahearing.sms.senderNumbers.dto.request;

import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
@Schema(name = "sms 발신번호 목록 조회 req")
public class FindSenderNumbersReq extends PaginationReq {

	@Schema(description = "가맹점 ID, 전체 X, 본부는 0", example = "0")
	@NotNull(message = "가맹점 ID는 null일 수 없습니다.")
	private Integer franchiseId;
}
