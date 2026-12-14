package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class SurveyQuestion {

    @Schema(description = "oid")
    private Integer oid;

    @Schema(description = "설문서식 oid")
    private Integer surveyOid;

    @Schema(description = "질문 내용")
    private String content;

    @Schema(description = "질문 유형 (0: 객관식, 1: 주관식)")
    private Integer type;

    @Schema(description = "답변 필수 여부(N: 미필수, Y: 필수)")
    private String requireYn;

    @Schema(description = "순서 (번호)")
    private Integer order;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;
}