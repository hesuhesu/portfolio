package com.straumann.board.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UploadBoardFileReq {
    @Schema(description = "게시판 pk")
    private Long boardId;
    @Schema(description = "파일 경로")
    private String url;
    @Schema(description = "원본 파일 명")
    private String originalName;
}
