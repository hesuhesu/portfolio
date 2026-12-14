package com.hanahearing_mobile.point.dto.response;

import java.time.LocalDateTime;
import lombok.Builder;
import lombok.Data;

/** 쿠폰 사용 완료 처리 결과 */
@Data
@Builder
public class UseGiftCouponResponse {

	private Long giftCouponId;
	private String giftName;
	private LocalDateTime usedAt;
}
