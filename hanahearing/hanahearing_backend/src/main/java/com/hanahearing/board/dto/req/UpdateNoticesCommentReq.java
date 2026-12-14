package com.hanahearing.board.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateNoticesCommentReq {
    @Schema(description = "댓글 ID")
    private Integer noticesCommentId;
    @Schema(description = "수정할 댓글 내용")
    private String content;
}
