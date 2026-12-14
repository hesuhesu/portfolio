package com.healingsam.angeljournal.user.survey.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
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
public class SurveyQuestionRes {

    @Schema(description = "oid")
    private Integer oid;

    @Schema(description = "질문서식 oid")
    private Integer surveyOid;

    @Schema(description = "질문 내용(HTML?)")
    private String content;

    @Schema(description = "질문 필수 여부(Y/N)")
    private String requireYn;

    @Schema(description = "질문 유형(0: 객관식, 1; 주관식)")
    private Integer type;

    @Schema(description = "질문 순서(번호, 1~)")
    private Integer order;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "객관식 보기 목록")
    @Valid
    private List<SurveyQuestionOptionRes> optionList;
}
