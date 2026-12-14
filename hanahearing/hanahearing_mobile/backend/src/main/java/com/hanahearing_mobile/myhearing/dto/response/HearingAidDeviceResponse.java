package com.hanahearing_mobile.myhearing.dto.response;

import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 내 보청기 탭 — 보청기 카드 1건 */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HearingAidDeviceResponse {

	private Long customerHearingAidId;
	private String side;
	private String sideLabel;
	private String productDisplayName;
	private String typeLabel;
	private LocalDate purchaseDate;
	private String franchiseName;
	private LocalDate warrantyExpiresAt;
	private Long warrantyDaysUntil;
	private Integer repairCount;
	private LocalDate latestRepairDate;
	private Long saleId;
	private boolean hasPurchaseContract;
	private boolean hasDeliveryCertificate;
}
