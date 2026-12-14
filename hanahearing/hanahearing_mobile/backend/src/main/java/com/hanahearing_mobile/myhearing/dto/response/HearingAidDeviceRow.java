package com.hanahearing_mobile.myhearing.dto.response;

import java.time.LocalDate;
import lombok.Getter;
import lombok.Setter;

/** customer_hearing_aid + 판매·상품 조인 flat row */
@Getter
@Setter
public class HearingAidDeviceRow {

	private Long customerHearingAidId;
	private String side;
	private String serialNumber;
	private Boolean useFlag;
	private Long productId;
	private String productName;
	private String manufacturerName;
	private String hearingAidTypeName;
	private String hearingAidTypeKorName;
	private LocalDate purchaseDate;
	private Integer warrantyPeriodMonths;
	private String franchiseName;
	private Long saleId;
	private Long experienceId;
	private Boolean hasPurchaseContract;
	private Boolean hasDeliveryCertificate;
	private Integer repairCount;
	private LocalDate latestRepairDate;
}
