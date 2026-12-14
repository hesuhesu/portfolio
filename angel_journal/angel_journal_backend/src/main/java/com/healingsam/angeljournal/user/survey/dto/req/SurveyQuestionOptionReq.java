package com.healingsam.angeljournal.user.survey.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SurveyQuestionOptionReq {

    @Schema(description = "객관식 보기 내용")
    @NotBlank(message = "객관식 보기 내용을 입력해주세요.")
    private String content;

    @Schema(description = "객관식 보기 번호(순서 1~)")
    @NotNull(message = "객관식 보기 번호를 입력해주세요.")
    @Min(value = 1, message = "객관식 보기 번호는 1번부터 가능합니다.")
    private Integer order;
}
