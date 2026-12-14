package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Alert {

	@Schema(description = "알림 ID")
	private Integer alertId;

	@Schema(description = "생성 일시")
	private LocalDateTime createdAt;

	@Schema(description = "수정 일시")
	private LocalDateTime updatedAt;

	@Schema(description = "삭제 일시")
	private LocalDateTime deletedAt;

	@Schema(description = "알림 제목")
	private String title;

	@Schema(description = "알림 발생 참조 ID")
	private Integer refId;

	@Schema(description = "알림 발생 참조 유형 / N: 공지사항, O: 주문, R: 반품, U: 미납")
	private String refType;

	@Schema(description = "사용자 ID")
	private Integer userId;

	@Schema(description = "상단 내 알림 목록에서 읽음 여부")
	private Boolean isRead;

	@Schema(description = "실시간 알림 표시 여부")
	private Boolean isShow;

	@Schema(description = "가맹점 ID")
	private Integer franchiseId;

	@Schema(description = "가맹점명")
	private String franchiseName;
}