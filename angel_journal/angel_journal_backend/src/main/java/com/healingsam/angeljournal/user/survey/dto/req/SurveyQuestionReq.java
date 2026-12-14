package com.healingsam.angeljournal.user.survey.dto.req;

import com.healingsam.angeljournal.common.enums.YND;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SurveyQuestionReq {

    @Schema(description = "질문 내용(HTML?)")
    @NotBlank(message = "질문 내용을 입력해주세요.")
    private String content;

    @Schema(description = "질문 필수 여부(Y/N)")
    @NotNull(message = "질문 필수 여부를 선택해주세요.")
    private YND requireYn;

    @Schema(description = "질문 유형(0: 객관식, 1; 주관식)")
    @Min(value = 0, message = "질문 유형은 객관식(0) 또는 주관식(1)만 가능합니다.")
    @Max(value = 1, message = "질문 유형은 객관식(0) 또는 주관식(1)만 가능합니다.")
    @NotNull(message = "질문 유형을 선택해주세요.")
    private Integer type;

    @Schema(description = "질문 순서(번호, 1~)")
    @NotNull(message = "질문 순서 입력은 필수입니다.")
    @Min(1)
    private Integer order;

    @Schema(description = "객관식 보기 목록")
//    @Valid
    private List<SurveyQuestionOptionReq> optionList;
}
