package com.hanahearing_mobile.point.domain;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 포인트로 교환 가능한 기프트(쿠폰) 카탈로그 — `mo_gift` */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Gift {

	private Long giftId;
	/** 카탈로그 식별 코드 (UK) */
	private String code;
	private String name;
	private String description;
	/** 교환에 필요한 포인트 */
	private Long price;
	private LocalDateTime createdAt;
	private LocalDateTime updatedAt;

	/** 현재 잔액으로 이 기프트를 교환할 수 있는지 */
	public boolean isRedeemableWith(long pointBalance) {
		return price != null && price > 0 && pointBalance >= price;
	}
}
