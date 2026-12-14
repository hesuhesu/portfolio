package com.hanahearing.board.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "공지사항 확인자 정보")
public class ConfirmerData {

	@Schema(description = "가맹점 ID (그룹핑용)")
	private Integer franchiseId;

	@Schema(description = "사용자 ID")
	private Integer userId;

	@Schema(description = "사용자명")
	private String userName;

	@Schema(description = "역할", example = "2")
	private String role;

	@Schema(description = "역할명", example = "점주")
	private String roleLabel;

	@Schema(description = "확인 일시")
	private LocalDateTime confirmedAt;
}
