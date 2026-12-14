package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class SurveyQuestionOption {

    private Integer oid;

    @Schema(description = "설문 oid")
    private Integer surveyQuestionOid;

    @Schema(description = "옵션 내용")
    private String content;

    @Schema(description = "순서 (번호)")
    private Integer order;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;
}