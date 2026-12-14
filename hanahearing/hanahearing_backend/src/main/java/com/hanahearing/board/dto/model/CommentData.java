package com.hanahearing.board.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.Data;

@Data
public class CommentData {

	@Schema(description = "댓글 ID")
	private Integer inquiryCommentId;

	@Schema(description = "작성자 ID")
	private Integer authorId;

	@Schema(description = "작성자 이름")
	private String authorName;

	@Schema(description = "내용")
	private String content;

	@Schema(description = "생성 일시")
	private LocalDateTime createdAt;

	@Schema(description = "수정 일시")
	private LocalDateTime updatedAt;

	@Schema(description = "수정 여부")
	private Boolean isUpdated;
}
