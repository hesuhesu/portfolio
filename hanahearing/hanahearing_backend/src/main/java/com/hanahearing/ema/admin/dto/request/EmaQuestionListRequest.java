package com.hanahearing.ema.admin.dto.request;

import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
public class EmaQuestionListRequest extends PaginationReq {

	@Schema(description = "검색어 (code 또는 text)", example = "Q1")
	private String keyword;

	@Schema(description = "시작질문만 조회", example = "false")
	private Boolean isStartOnly;

	@Schema(description = "복수 응답만 조회", example = "false")
	private Boolean isMultiResponseOnly;

	@Schema(description = "비활성 질문 포함", example = "false")
	private Boolean showInactive = false;
}
