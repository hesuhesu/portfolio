package com.hanahearing.survey.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "설문 가맹점 참여 정보")
public class SurveyFranchiseParticipationData {

    @Schema(description = "가맹점 ID", example = "1")
    private Integer franchiseId;

    @Schema(description = "가맹점명", example = "강남센터")
    private String centerName;

    @Schema(description = "첫 참여자명", example = "홍길동")
    private String firstParticipantName;

    @Schema(description = "첫 참여일시", example = "2024-01-15 14:30")
    private String firstParticipatedAt;

    @Schema(description = "점주 참여 여부", example = "true")
    private Boolean isOwnerParticipated;

    @Schema(description = "전체 참여자 목록 (모달용)")
    private List<SurveyParticipantData> participants;
}
