package com.straumann.board.dto.res;

import com.straumann.board.dto.req.UploadBoardFileReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetBoardDetailRes {
    @Schema(description = "게시판 PK")
    private Long id;
    @Schema(description = "게시판 제목")
    private String title;
    @Schema(description = "첨부파일 경로")
    private List<UploadBoardFileReq> file;
    @Schema(description = "작성일자")
    private LocalDateTime createdAt;
    @Schema(description = "내용")
    private String content;
    @Schema(description = "조회수")
    private Long viewCount;
}
