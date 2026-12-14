package com.hanahearing_mobile.myhearing.dto.response;

import java.time.LocalDate;
import lombok.Getter;
import lombok.Setter;

/** 보증 관리 상세 — repair 목록 row */
@Getter
@Setter
public class MyHearingWarrantyRepairRow {

	private Long repairId;
	private LocalDate repairDate;
	private String repairType;
	private String paymentType;
	private String franchiseName;
	private String content;
}
