package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class SurveyAnswer {

    @Schema(description = "설문 응답 oid")
    private Integer oid;

    @Schema(description = "설문 응답 옵션 oid(객관식의 경우)")
    private Integer surveyQuestionOptionOid;

    @Schema(description = "답변 내용(주관식의 경우)")
    private String answerContent;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "설문 질문 oid")
    private Integer surveyQuestionOid;
}