package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class Survey {
    @Schema(description = "설문 oid")
    private Integer oid;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Schema(description = "학교 구분 (K,E,M,H)")
    private SchoolSubType schoolSub;

    @Schema(description = "제목")
    private String title;

    @Schema(description = "링크 (url)")
    private String link;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "제목 상세 내용")
    private String content;
}