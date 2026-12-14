package com.hanahearing.board.dto.res;

import com.hanahearing.board.dto.model.CommentAuthorData;
import com.hanahearing.board.dto.model.NoticesCommentData;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetNoticesCommentRes {
    @Schema(description = "댓글 데이터")
    private NoticesCommentData noticesCommentData;
    @Schema(description = "작성자 정보")
    private CommentAuthorData commentAuthorData;
}
