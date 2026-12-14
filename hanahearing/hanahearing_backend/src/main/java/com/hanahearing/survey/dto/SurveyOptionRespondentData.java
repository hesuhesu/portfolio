package com.hanahearing.survey.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 설문 특정 선택지를 고른 응답자 1행 (센터·사용자 표용; participatedAt은 해당 선택지 응답 시각) */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SurveyOptionRespondentData {

	@Schema(description = "가맹점 ID")
	private Integer franchiseId;

	@Schema(description = "센터명")
	private String centerName;

	@Schema(description = "사용자 ID")
	private Integer userId;

	@Schema(description = "사용자명")
	private String userName;

	@Schema(description = "역할 (2:점주, 3:직원)")
	private String role;

	@Schema(description = "역할명")
	private String roleLabel;

	@Schema(description = "해당 선택지 응답 시각")
	private String participatedAt;
}
