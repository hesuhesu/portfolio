package com.hanahearing.board.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "공지사항 작성자 정보")
public class CommentAuthorData {
    @Schema(description = "유저 ID")
    private Integer userId;
    @Schema(description = "로그인 ID")
    private String loginId;
    @Schema(description = "유저 권한")
    private String role;
}
