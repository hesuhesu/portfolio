package com.hanahearing.experience.dto.request;

import com.hanahearing.experience.dto.model.RefundExperienceItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Schema(description = "체험 취소 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RefundExperienceReq {

	@Schema(description = "체험 ID")
	@NotNull(message = "체험 건 ID가 없습니다.")
	@Min(value = 1, message = "체험 건 ID가 없습니다.")
	private Long experienceId;

	@Schema(description = "체험 품목 (미전송 시 서버가 DB 품목으로 재등록 처리)")
	@Valid
	private List<RefundExperienceItemData> refundExperienceItemDataList;

	private Integer userId;
}
