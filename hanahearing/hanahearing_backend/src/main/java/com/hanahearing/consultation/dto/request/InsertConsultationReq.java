package com.hanahearing.consultation.dto.request;

import com.hanahearing.domain.Audiogram;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "상담 등록 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsertConsultationReq {

	@Schema(description = "상담 ID", hidden = true)
	private Long consultationId;

	@Schema(description = "고객 ID")
	@NotNull(message = "고객 ID가 없습니다.")
	@Min(value = 1, message = "고객 ID가 없습니다.")
	private Long customerId;

	@Schema(description = "담당자 ID")
	@NotNull(message = "담당자 ID가 없습니다.")
	@Min(value = 1, message = "담당자 ID가 없습니다.")
	private Long managerId;

	@Schema(description = "가맹점 ID")
	@NotNull(message = "가맹점 ID가 없습니다.")
	@Min(value = 1, message = "가맹점 ID가 없습니다.")
	private Long franchiseId;

	@Schema(description = "상담일시")
	@NotNull(message = "상담일시가 없습니다.")
	private LocalDateTime consultationDate;

	@Schema(description = "보청기 정보(보유보청기ID)")
	@NotNull(message = "보청기 정보가 없습니다.")
	private String hearingAidInfoId;

	@Schema(description = "상담 분류1")
	private String type1;

	@Schema(description = "상담 분류2")
	private String type2;

	@Schema(description = "상담 제목")
	@NotNull(message = "상담 제목이 없습니다.")
	private String title;

	@Schema(description = "상담내용(C)")
	private String complain;

	@Schema(description = "상담내용(A)")
	private String action;

	@Schema(description = "상담내용(R)")
	private String record;

	@Schema(description = "상담내용(P)")
	private String plan;

	@Schema(description = "최근 오디오 그램")
	private Audiogram audiogram;

	@Schema(description = "녹음 원본 텍스트")
	private String transcript;

	@Schema(description = "센터명")
	private String franchiseName; // 센터명
	@Schema(description = "센터장명")
	private String managerName; // 센터장명


	Boolean isSkipSend = false;
}
