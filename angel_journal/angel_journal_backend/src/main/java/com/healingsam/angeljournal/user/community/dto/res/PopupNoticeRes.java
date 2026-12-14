package com.healingsam.angeljournal.user.community.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "메인 팝업 공지 응답")
public class PopupNoticeRes {

    @Schema(description = "공지 OID", example = "1")
    private Integer oid;

    @Schema(description = "제목")
    private String title;

    @Schema(description = "본문(HTML)")
    private String content;

    @Schema(description = "팝업 우선순위 (오름차순)", example = "1")
    private Integer popupPriority;

    @Schema(description = "등록일시", hidden = true)
    private LocalDateTime registDt;

    @Schema(description = "팝업 메타 원본", hidden = true)
    private String contentTemp;
}

