package com.hanahearing.repair.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Schema(description = "수리 인도완료 취소 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeliverCancelRepairReq {

	@Schema(description = "수리 ID")
	@NotNull(message = "수리 건 ID가 없습니다.")
	@Min(value = 1, message = "수리 건 ID가 없습니다.")
	private Long repairId;
}
