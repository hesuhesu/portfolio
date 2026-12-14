package com.hanahearing.newstatistics.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "신규 통계 엑셀 업로드 결과")
public class UploadNewStatisticsRes {

	@Schema(description = "성공 목록")
	@Builder.Default
	private List<UploadSuccessItem> successList = new ArrayList<>();

	@Schema(description = "실패 목록")
	@Builder.Default
	private List<UploadFailItem> failList = new ArrayList<>();

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	@Schema(description = "업로드 성공 건")
	public static class UploadSuccessItem {

		@Schema(description = "가맹점명", example = "하나강남점")
		private String franchiseName;

		@Schema(description = "연월", example = "2026-04")
		private String baseAt;

		@Schema(description = "처리 구분", example = "INSERT",
				allowableValues = {"INSERT", "UPDATE"})
		private String action;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	@Schema(description = "업로드 실패 건")
	public static class UploadFailItem {

		@Schema(description = "가맹점명", example = "하나강남점")
		private String franchiseName;

		@Schema(description = "연월", example = "2026-04")
		private String baseAt;

		@Schema(description = "실패 사유", example = "존재하지 않는 가맹점명입니다.")
		private String reason;
	}
}
