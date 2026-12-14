package com.hanahearing.experience.dto.request;

import com.hanahearing.experience.dto.model.ExperienceAcceptanceData;
import com.hanahearing.experience.dto.model.InsertExperienceItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Schema(description = "체험 수정 Req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateExperienceReq {

	@Schema(description = "체험 ID")
	private Long experienceId;

	@Schema(description = "접수 일시")
	@NotNull(message = "접수 일시가 없습니다.")
	private LocalDate receiptAt;

	@Schema(description = "체험기간 시작일")
	@NotNull(message = "체험기간 시작일이 없습니다.")
	private LocalDate experienceStartAt;

	@Schema(description = "체험기간 종료일")
	@NotNull(message = "체험기간 종료일이 없습니다.")
	private LocalDate experienceEndAt;

	@Schema(description = "체험 구분, EXP(체험착용) / RENT(대여) / ONSITE(현장청음)")
	@NotNull(message = "체험 구분을 선택해주세요.")
	@NotEmpty(message = "체험 구분을 선택해주세요.")
	private String experienceType;

	@Schema(description = "참고(코멘트)")
	private String remark;

	@Schema(description = "동의서 파일 제거 여부")
	private Boolean acceptanceRemoveFlag;

	@Schema(description = "신분증 파일 제거 여부")
	private Boolean idcopyRemoveFlag;

	@Schema(description = "체험 품목 목록")
	@NotNull(message = "체험 품목을 추가해주세요.")
	@NotEmpty(message = "체험 품목을 추가해주세요.")
	@Valid
	private List<InsertExperienceItemData> itemDataList;

	@Schema(description = "체험 동의서")
	@Valid
	private ExperienceAcceptanceData experienceAcceptance;

	private Boolean isSkipSend;

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	public static class ExperienceDetailSalePrice {

		private Long experienceDetailId;
		private Long salePrice;
	}
}
