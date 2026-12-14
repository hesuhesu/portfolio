package com.hanahearing.survey.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "설문 참여자 정보")
public class SurveyParticipantData {

    @Schema(description = "가맹점 ID", example = "1")
    private Integer franchiseId;

    @Schema(description = "사용자 ID", example = "123")
    private Integer userId;

    @Schema(description = "사용자명", example = "홍길동")
    private String userName;

    @Schema(description = "역할 (2:점주, 3:직원)", example = "2")
    private String role;

    @Schema(description = "역할명", example = "점주")
    private String roleLabel;

    @Schema(description = "참여일시", example = "2024-01-15 14:30")
    private String participatedAt;
}
