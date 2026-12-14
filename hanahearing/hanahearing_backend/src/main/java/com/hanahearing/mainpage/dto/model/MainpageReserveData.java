package com.hanahearing.mainpage.dto.model;

import com.hanahearing.customer.dto.middle.CustomerMiddleCardOwnedHearingAidItemData;
import com.hanahearing.reserve.domain.ReservePurpose;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "메인페이지 캘린더 예약 data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MainpageReserveData {

	@Schema(description = "예약 ID")
	private Long reserveId;

	@Schema(description = "고객 ID")
	private Long customerId;

	@Schema(description = "고객명")
	private String customerName;
	private String customerAlias;

	@Schema(description = "담당자 ID")
	private Long managerId;

	@Schema(description = "담당자명")
	private String managerName;

	@Schema(description = "가맹점 ID")
	private Long franchiseId;

	@Schema(description = "가맹점명")
	private String franchiseName;

	@Schema(description = "예약 일시")
	private LocalDateTime reserveAt;

	@Schema(description = "예약 종료 일시")
	private LocalDateTime reserveEndAt;

	@Schema(
			description =
					"예약 목적 / 1·2-신규상담, 3-착용, 4-착용검사, 5-수리, 6-출장, 7-구매, 8-기록상담, 9-실이측정, 10-정기관리, 11-소리조절")
	private Long purpose;

	public String getPurposeName() {
		return ReservePurpose.labelOf(purpose);
	}

	@Schema(description = "예약 상태 / 1-예약(기본), 2-방문확인, 3-방문안함, 4-예약취소")
	private Long status;

	public String getStatusName() {
		return switch (getStatus().intValue()) {
			case 1 -> "예약";
			case 2 -> "방문확인";
			case 3 -> "방문안함";
			case 4 -> "예약취소";
			default -> "";
		};
	}

	@Schema(description = "내용")
	private String content;

	@Schema(description = "등록일시")
	private LocalDateTime createdAt;

	@Schema(description = "수정일시")
	private LocalDateTime updatedAt;

	@Schema(description = "보유 보청기 목록")
	private List<CustomerMiddleCardOwnedHearingAidItemData> hearingAidInfoList;
}
