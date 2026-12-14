package com.hanahearing.consultation.dto.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.hanahearing.customer.dto.middle.CustomerMiddleCardCommon;
import com.hanahearing.customer.dto.middle.CustomerMiddleCardOwnedHearingAidItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객정보 중간 탭 상담 카드 data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConsultationCardData implements CustomerMiddleCardCommon {

	@Schema(description = "상담 ID")
	private Long consultationId;

	@Schema(description = "고객 ID")
	private Long customerId;

	@Schema(description = "고객명")
	private String customerName;
	private String customerAlias;

	@Schema(description = "고객 생년월일")
	private String customerBirth;

	@Schema(description = "가맹점 ID")
	private Long franchiseId;

	@Schema(description = "가맹점명")
	private String franchiseName;

	@Schema(description = "담당자 ID")
	private Long managerId;

	@Schema(description = "담당자명")
	private String managerName;

	@Schema(description = "상담일시")
	private LocalDateTime consultationDate;

	@Schema(description = "보청기 정보(보유보청기ID)")
	private String hearingAidInfoId;

	@Schema(description = "보유 보청기 목록")
	private List<CustomerMiddleCardOwnedHearingAidItemData> hearingAidInfoList;

	@Schema(description = "상담 분류1")
	private String type1;

	@Schema(description = "상담 분류2")
	private String type2;

	@Schema(description = "상담 제목")
	private String title;

	@Schema(description = "상담내용(C)")
	private String complain;

	@Schema(description = "상담내용(A)")
	private String action;

	@Schema(description = "상담내용(R)")
	private String record;

	@Schema(description = "상담내용(P)")
	private String plan;

	@Schema(description = "내용")
	private String content;

	@Schema(description = "등록일시")
	private LocalDateTime createdDate;

	@Schema(description = "카드 타입")
	@JsonProperty("dataType")
	private final String dataType = "consultation";

	@Override
	@JsonProperty("createdDateForSort")
	public LocalDateTime getDateForSort() {
		return consultationDate;
	}
}
