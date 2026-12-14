package com.straumann.board.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetBoardListRes {
    @Schema(description = "게시판 pk")
    private Long id;
    @Schema(description = "게시판 제목")
    private String title;
    @Schema(description = "첨부파일 유무")
    private Boolean isFile;
    @Schema(description = "작성일자")
    private LocalDateTime createdAt;
    @Schema(description = "조회수")
    private Long viewCount;
}
