package com.hanahearing.ema.admin.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PointSettingResponse {

	@Schema(description = "정책명 (PK)", example = "EMA_COMPLETE")
	private String policyName;

	@Schema(description = "적립금 금액", example = "150")
	private Long value;

	@Schema(description = "설명", example = "청취기록 1회 완료")
	private String remark;

	@Schema(description = "수정일시")
	private LocalDateTime updatedAt;
}
