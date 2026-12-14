package com.hanahearing_mobile.ema.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** EMA 설문 질문·선택지·분기 규칙 전체 응답 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SurveyQuestionsResponse {

    private List<QuestionDto> questions;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class QuestionDto {

        private Long questionId;

        private String code;

        private String text;

        @JsonProperty("isStart")
        private Boolean isStart;

        @JsonProperty("isMultiResponse")
        private Boolean isMultiResponse;

        private List<ItemDto> items;

        private List<BranchDto> branches;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ItemDto {

        private Long itemId;

        private String text;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class BranchDto {

        private Long nextQuestionId;

        @JsonProperty("isDefault")
        private Boolean isDefault;

        private String conditionType;

        private Integer priority;

        /** 이 분기 조건을 구성하는 선택지 ID 목록 */
        private List<Long> itemIds;
    }
}
