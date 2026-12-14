package com.healingsam.angeljournal.user.survey.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
@AllArgsConstructor
@NotNull
public class SurveyAnswerReq {

    @Schema(hidden = true)
    private Integer surveyOid;

    @Schema(description = "답변 내용 목록")
    @NotEmpty(message = "답변을 입력해주세요.")
    private List<@Valid AnswerInfo> answerList;

    @Data
    @Builder
    @AllArgsConstructor
    @NotNull
    public static class AnswerInfo {

        @Schema(description = "설문 질문 oid")
        @NotNull
        private Integer surveyQuestionOid;

        @Schema(description = "선택한 옵션 oid (객관식의 경우)")
        private Integer surveyQuestionOptionOid;

        @Schema(description = "주관식 답변 (주관식의 경우)")
        private String surveyAnswer;
    }

}
