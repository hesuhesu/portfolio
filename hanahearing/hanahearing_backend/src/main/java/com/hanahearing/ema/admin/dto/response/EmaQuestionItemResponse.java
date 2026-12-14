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
public class EmaQuestionItemResponse {

	@Schema(description = "문항 ID", example = "101")
	private Long emaQuestionItemId;

	@Schema(description = "질문 ID", example = "1")
	private Long emaQuestionId;

	@Schema(description = "문항 텍스트", example = "네, 착용 중이에요")
	private String text;

	@Schema(description = "척도 값", example = "0")
	private Integer value;

	@Schema(description = "활성 여부")
	private Boolean isActive;

	@Schema(description = "생성일시")
	private LocalDateTime createdAt;

	@Schema(description = "수정일시")
	private LocalDateTime updatedAt;
}
