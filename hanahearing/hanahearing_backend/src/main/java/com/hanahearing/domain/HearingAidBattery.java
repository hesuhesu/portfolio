package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class HearingAidBattery {

	@Schema(description = "보청기 배터리 ID")
	private Long hearingAidBatteryId;

	@Schema(description = "제조사 ID")
	private Integer manufacturerId;

	@Schema(description = "배터리 값")
	private String batteryValue;

	@Schema(description = "생성 일자")
	private LocalDate createdAt;

	@Schema(description = "수정 일자")
	private LocalDate updatedAt;

	@Schema(description = "카테고리 코드")
	private String categoryCode;

	@Schema(description = "삭제 여부")
	private Boolean isDeleted;
}
