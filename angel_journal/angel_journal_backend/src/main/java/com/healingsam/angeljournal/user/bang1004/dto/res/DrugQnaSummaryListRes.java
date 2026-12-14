package com.healingsam.angeljournal.user.bang1004.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DrugQnaSummaryListRes {

    @Schema(description = "의약품 QnA 게시물 id")
    private Integer oid;

    @Schema(description = "제목")
    private String title;

    @Schema(description = "작성 일자")
    private LocalDateTime createDt;

    @Schema(description = "연결 링크 (천사방)")
    private String url;
}
