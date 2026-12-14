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
@Schema(description = "공지사항 댓글 정보")
public class NoticesCommentData {
    @Schema(description = "공지사항 댓글 ID")
    private Integer noticesCommentId;
    @Schema(description = "공지사항 ID")
    private Integer noticesId;
    @Schema(description = "작성자 ID")
    private Integer authorId;
    @Schema(description = "내용")
    private String content;
    @Schema(description = "작성일시")
    private LocalDateTime createdAt;
    @Schema(description = "수정일시")
    private LocalDateTime updatedAt;
    @Schema(description = "논리삭제플래그")
    private Boolean isDeleted;
    @Schema(description = "논리삭제시각")
    private LocalDateTime deletedAt;
    @Schema(description = "가맹정 ID")
    private Integer franchiseId;
}
