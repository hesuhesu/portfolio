package com.healingsam.angeljournal.user.survey.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SurveyStatisticRes {

    @Schema(description = "설문 OID")
    private Integer surveyOid;

    @Schema(description = "설문 제목")
    private String surveyTitle;

    @Schema(description = "총 답변 수")
    private Integer totalAnswerCount;

    @Schema(description = "설문 질문 목록")
    private List<SurveyQuestionInfo> surveyQuestionList;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class SurveyQuestionInfo {

        @Schema(description = "질문 OID")
        private Integer surveyQuestionOid;

        @Schema(description = "질문 내용")
        private String surveyQuestionContent;

        @Schema(description = "질문 유형 (0: 객관식, 1: 주관식)")
        private Integer surveyQuestionType;

        @Schema(description = "답변 정보")
        private List<SurveyAnswerInfo> surveyAnswerList;

    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class SurveyAnswerInfo {

        @Schema(description = "질문 옵션 OID (객관식)")
        private Integer surveyQuestionOptionOid;

        @Schema(description = "질문 옵션 내용")
        private String surveyQuestionOptionContent;

        @Schema(description = "질문 옵션 순서 (1~)")
        private Integer surveyQuestionOptionOrder;

        @Schema(description = "주관식 답변 내용 (객관식일 경우 null)")
        private String surveySubjectiveAnswerContent;

        @Schema(description = "응답 수 (객관식/주관식 모두 1건당 1로 계산)")
        private Integer answerCount;
    }
}
