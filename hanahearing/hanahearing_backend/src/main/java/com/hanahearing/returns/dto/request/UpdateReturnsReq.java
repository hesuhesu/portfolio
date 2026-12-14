package com.hanahearing.returns.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Schema(description = "반품 상태 수정 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateReturnsReq {

	@Schema(description = "반품 ID 목록")
	@NotNull(message = "반품 ID 목록이 없습니다.")
	@NotEmpty(message = "반품 ID 목록이 없습니다.")
	private List<Long> returnsIdList;

	@Schema(description = "바꿀 상태, 1-승인 / 2-거절 / 3-처리 완료(후입금) / 4-반품취소 / 5-승인취소")
	@NotNull(message = "바꿀 상태가 없습니다.")
	@Min(value = 1, message = "바꿀 상태가 없습니다.")
	private Long newStatus;

	@Schema(description = "처리자", hidden = true)
	private Integer handlerId;
}
