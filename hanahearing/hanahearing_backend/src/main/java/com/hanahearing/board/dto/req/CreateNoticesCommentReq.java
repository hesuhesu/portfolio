package com.hanahearing.board.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateNoticesCommentReq {
    @Hidden
    @Schema(description = "공지사항 댓글 ID")
    private Integer noticesCommentId;
    @Hidden
    @Schema(description = "공지사항 댓글 작성자 ID")
    private Integer authorId;
    @Schema(description = "공지사항 ID")
    private Integer noticesId;
    @Schema(description = "가맹점 ID")
    private Integer franchiseId;
    @Schema(description = "댓글 내용")
    private String content;
}
