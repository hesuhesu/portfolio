package com.hanahearing.board.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class GetAuthForCreateNoticeRes {
    @Schema(description = "공지사항 게시 권한 여부")
    private Boolean isAuth;
}
