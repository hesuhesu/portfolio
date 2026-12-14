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
public class AdminMedicalSurveyOptionBak {

    @Schema(description = "문진표 질문관리 옵션 oid")
    private Integer oid;

    @Schema(description = "문진표 질문관리 oid")
    private Integer adminMedicalSurveyOid;

    @Schema(description = "문진표 문항 번호(4~6)")
    private Integer surveyNumber;

    @Schema(description = "옵션 내용")
    private String content;

    @Schema(description = "옵션 번호(순서, 1~)")
    private Integer order;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;
}