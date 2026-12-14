package com.hanahearing_mobile.ema.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 기록 요약 조회 결과")
public class EmaSummaryResponse {

    @Schema(description = "EMA 기록 ID")
    private Long emaId;

    @Schema(description = "일일 회차 순서 (1~4)")
    private Integer dailySequence;

    @Schema(description = "EMA 기록일")
    private LocalDate emaDate;

    @Schema(description = "응답 요약 목록")
    private List<AnswerSummaryDto> answers;

    @Schema(description = "자유기술 텍스트")
    private String comment;

    @Schema(description = "자유기술 음성 파일 URL")
    private String commentRecordUrl;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    @Schema(description = "질문별 응답 요약")
    public static class AnswerSummaryDto {

        @Schema(description = "질문 ID")
        private Long questionId;

        @Schema(description = "질문 코드")
        private String questionCode;

        @Schema(description = "질문 텍스트")
        private String questionText;

        @Schema(description = "선택한 항목 목록")
        private List<ItemSummaryDto> selectedItems;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    @Schema(description = "선택한 항목")
    public static class ItemSummaryDto {

        @Schema(description = "항목 ID")
        private Long itemId;

        @Schema(description = "항목 텍스트")
        private String text;
    }
}
