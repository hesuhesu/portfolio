package com.hanahearing_mobile.ema.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 설문 응답 제출 요청")
public class SubmitSurveyRequest {

    @NotNull
    @Schema(description = "일일 회차 순서 (0~4)", example = "2")
    private Integer dailySequence;

    @NotNull
    @Size(min = 1)
    @Schema(description = "질문별 응답 목록")
    private List<AnswerDto> answers;

    @Schema(description = "자유기술 내용 (nullable)")
    private String comment;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    @Schema(description = "질문별 응답")
    public static class AnswerDto {

        @NotNull
        @Schema(description = "질문 ID", example = "1")
        private Long questionId;

        @NotNull
        @Size(min = 1)
        @Schema(description = "선택한 항목 ID 목록", example = "[1]")
        private List<Long> selectedItemIds;
    }
}
