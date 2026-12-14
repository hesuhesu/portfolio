package com.hanahearing_mobile.point.dto.response;

import java.util.List;
import lombok.Builder;
import lombok.Data;

/** 기프트 카탈로그 목록 */
@Data
@Builder
public class GetGiftListResponse {

	private List<GiftItemResponse> gifts;
}
