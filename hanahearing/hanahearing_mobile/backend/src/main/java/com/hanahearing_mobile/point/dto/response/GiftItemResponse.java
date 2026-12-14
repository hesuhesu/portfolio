package com.hanahearing_mobile.point.dto.response;

import lombok.Builder;
import lombok.Data;

/** 교환 가능 기프트 카탈로그 항목 */
@Data
@Builder
public class GiftItemResponse {

	private Long giftId;
	private String code;
	private String name;
	private String description;
	private long price;
	private boolean redeemable;
}
