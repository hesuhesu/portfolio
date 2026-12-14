package com.straumann.board.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UploadBoardReq {
    @Hidden
    @Schema(description = "게시판 pk")
    private Long boardId;
    @Schema(description = "제목")
    private String title;
    @Schema(description = "내용")
    private String content;
}
