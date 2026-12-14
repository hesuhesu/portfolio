package com.healingsam.angeljournal.user.survey.dto.req;

import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SurveySaveReq {

    @Schema(description = "설문 서식 oid (null 이면 생성, 아니면 수정)")
    private Integer oid;

    @Schema(description = "학교 oid")
    @NotNull
    private Integer schoolOid;

    @Schema(description = "학교 구분")
    @NotNull(message = "학교 구분 정보가 누락되었습니다.")
    private SchoolSubType schoolSub;

    @Schema(description = "설문 제목 (HTML?)")
    @NotBlank(message = "설문 제목을 입력해주세요.")
    private String title;

//    @Schema(description = "설문 링크")
//    private String link;

    @Schema(description = "제목 상세 내용")
    private String content;

    @Schema(description = "질문 목록")
    @Valid
    private List<SurveyQuestionReq> questionList;
}
