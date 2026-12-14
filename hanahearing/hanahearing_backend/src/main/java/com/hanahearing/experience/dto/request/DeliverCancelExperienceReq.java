package com.hanahearing.experience.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "체험 인도완료 취소 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeliverCancelExperienceReq {

	@Schema(description = "체험 ID")
	@NotNull(message = "체험 건 ID가 없습니다.")
	@Min(value = 1, message = "체험 건 ID가 없습니다.")
	private Long experienceId;
}
