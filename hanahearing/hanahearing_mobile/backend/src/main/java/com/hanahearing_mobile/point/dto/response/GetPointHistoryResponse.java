package com.hanahearing_mobile.point.dto.response;

import java.util.List;
import lombok.Builder;
import lombok.Data;

/** 포인트 이력 목록 응답 */
@Data
@Builder
public class GetPointHistoryResponse {

	private List<PointHistoryItemResponse> content;
	private long totalElements;
	private boolean hasMore;
}
