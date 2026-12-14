package com.hanahearing_mobile.point.dto.response;

import java.time.LocalDateTime;
import lombok.Builder;
import lombok.Data;

/** 포인트 이력 한 건 — 앱 표시용 */
@Data
@Builder
public class PointHistoryItemResponse {

	private Long pointHistoryId;
	private String title;
	private String subtitle;
	private String timeLabel;
	private long changedAmount;
	private String iconType;
	private LocalDateTime createdAt;
}
