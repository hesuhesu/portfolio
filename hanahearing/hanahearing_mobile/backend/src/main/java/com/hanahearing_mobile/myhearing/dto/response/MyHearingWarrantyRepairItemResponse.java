package com.hanahearing_mobile.myhearing.dto.response;

import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 보증 관리 상세 — 수리 / AS 카드 1건 */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MyHearingWarrantyRepairItemResponse {

	private Long repairId;
	private String title;
	private String franchiseName;
	private LocalDate repairDate;
	private String paymentLabel;
}
