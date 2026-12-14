package com.hanahearing_mobile.point.dto.response;

import lombok.Builder;
import lombok.Data;

/** 포인트 적립 정책값 — mo_config_point 기반 */
@Data
@Builder
public class GetPointConfigResponse {

	private long emaCompletePoints;
	private long emaCommentPoints;
}
