package com.hanahearing_mobile.auth.dto;

import lombok.Data;

/** mo_app_code + customer + franchise JOIN */
@Data
public class MoAppCodeAccountSummaryRow {

	private String code;
	private String customerName;
	private String centerName;
	private String franchiseTel;
	private boolean tutorialEmaCompleted;
	private boolean tutorialGuideCompleted;
	private boolean termsAgreed;
}
