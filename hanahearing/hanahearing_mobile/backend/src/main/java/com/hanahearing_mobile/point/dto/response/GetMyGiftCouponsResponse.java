package com.hanahearing_mobile.point.dto.response;

import java.util.List;
import lombok.Builder;
import lombok.Data;

/** 내 쿠폰함 목록 */
@Data
@Builder
public class GetMyGiftCouponsResponse {

	private List<MyGiftCouponResponse> coupons;
}
