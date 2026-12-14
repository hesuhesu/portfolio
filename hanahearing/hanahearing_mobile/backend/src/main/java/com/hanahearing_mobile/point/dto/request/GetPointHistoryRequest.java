package com.hanahearing_mobile.point.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.Data;

/** 포인트 이력 목록 조회 요청 */
@Data
public class GetPointHistoryRequest {

	@Min(0)
	private int pageNo = 0;

	@Min(1)
	@Max(50)
	private int limit = 20;

	public int getOffset() {
		return pageNo * limit;
	}
}
