package com.hanahearing_mobile.point.dto.response;

import java.time.LocalDateTime;
import lombok.Builder;
import lombok.Data;

/** 기프트 교환 결과 */
@Data
@Builder
public class RedeemGiftResponse {

	private Long giftCouponId;
	private String giftName;
	private long deductedPoints;
	private long remainingBalance;
	private LocalDateTime expiredAt;
}
