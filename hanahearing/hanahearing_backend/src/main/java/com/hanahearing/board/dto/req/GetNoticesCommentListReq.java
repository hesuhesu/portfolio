package com.hanahearing.board.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GetNoticesCommentListReq {
    @Schema(description = "공지사항 ID")
    private Integer noticesId;
    @Schema(description = "가맹점 ID")
    private Integer franchiseId;
}
