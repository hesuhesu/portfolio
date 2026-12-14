package com.healingsam.angeljournal.user.survey.dto.res;

import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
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
public class SurveyRes {

    @Schema(description = "설문서식 oid")
    private Integer oid;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Schema(description = "학교 구분")
    private SchoolSubType schoolSub;

    @Schema(description = "설문 제목 (HTML?)")
    private String title;

    @Schema(description = "설문 링크")
    private String link;

    @Schema(description = "제목 상세 내용")
    private String content;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "질문 목록")
    private List<SurveyQuestionRes> questionList;
}
