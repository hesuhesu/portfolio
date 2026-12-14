package com.healingsam.angeljournal.user.survey.dto.res;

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
public class SurveyQuestionOptionRes {

    @Schema(description = "oid")
    private Integer oid;

    @Schema(description = "설문서식 질문 oid")
    private Integer surveyQuestionOid;

    @Schema(description = "객관식 보기 내용")
    private String content;

    @Schema(description = "객관식 보기 번호(순서 1~)")
    private Integer order;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;
}
