package com.hanahearing_mobile.point.dto.request;

import com.hanahearing_mobile.point.policy.GiftCatalogPolicy;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/** 포인트 현금 환전 신청 */
@Data
public class CashExchangeRequest {

	@NotBlank
	private String bank;

	@NotBlank
	private String accountName;

	@NotBlank
	private String accountNumber;

	@Min(GiftCatalogPolicy.CASH_EXCHANGE_MIN_POINTS)
	private long amount;
}
