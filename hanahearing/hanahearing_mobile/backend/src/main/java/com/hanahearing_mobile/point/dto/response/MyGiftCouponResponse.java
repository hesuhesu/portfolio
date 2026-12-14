package com.hanahearing_mobile.point.dto.response;

import java.time.LocalDateTime;
import lombok.Builder;
import lombok.Data;

/** 내 쿠폰함 항목 */
@Data
@Builder
public class MyGiftCouponResponse {

	private Long giftCouponId;
	private Long giftId;
	/** 발급 쿠폰 고유 코드 */
	private String code;
	/** 카탈로그 코드 (아이콘·유형 구분) */
	private String giftCode;
	private String giftName;
	private String giftDescription;
	private LocalDateTime expiredAt;
	private boolean used;
	private boolean available;
}
