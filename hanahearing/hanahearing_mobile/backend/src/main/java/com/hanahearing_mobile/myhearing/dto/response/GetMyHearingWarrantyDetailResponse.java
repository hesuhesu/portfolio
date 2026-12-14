package com.hanahearing_mobile.myhearing.dto.response;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 보증 관리 상세 — 보청기 요약 + 수리 / AS 이력 */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GetMyHearingWarrantyDetailResponse {

	private HearingAidDeviceResponse device;
	private List<MyHearingWarrantyRepairItemResponse> repairs;
}
