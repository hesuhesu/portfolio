package com.hanahearing.customer.dto.servicejourney;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.Data;

/** 여정 스텝 상세 */
@Data
public class ServiceJourneyStepDto {

	private Long journeyStepId;
	/** insert 시에만 사용 — 조회 SQL에는 없음 */
	private Long serviceJourneyId;
	private Integer stepNo;
	private String contextType;
	private Long contextId;
	private LocalDate scheduledDate;
	private String stepMemo;
	/** 체크리스트 미충족 상태에서 강제 완료한 경우 입력 사유 */
	private String forceCompleteReason;
	/** 현재 스텝으로 전진된 시각(여정 생성 시 1스텝 시드) */
	private LocalDateTime startedAt;
	private LocalDateTime completedAt;
	/** 본부 롤백 승인 후 해당 스텝만 재편집 허용. 재완료 시 클리어 */
	private LocalDateTime hqEditUnlockedAt;

	/**
	 * GET 응답용 — CURRENT | WITHIN_WINDOW | HQ_UNLOCKED | LOCKED_NEED_ROLLBACK | LOCKED
	 */
	private String editMode;
	/** completedAt + 7일 (없으면 null) */
	private LocalDateTime editWindowExpiresAt;
	/** 롤백 요청 PENDING 여부 */
	private Boolean rollbackRequestPending;

	private List<ServiceJourneyItemDto> items = new ArrayList<>();
	private List<ServiceJourneyAttachmentDto> attachments = new ArrayList<>();
}
