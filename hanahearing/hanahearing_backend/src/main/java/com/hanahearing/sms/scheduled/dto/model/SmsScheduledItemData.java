package com.hanahearing.sms.scheduled.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Schema(name = "sms 예약 발송 목록 item data")
public class SmsScheduledItemData {

	@Schema(description = "문자 묶음 ID")
	private String msgId;

	@Schema(description = "가맹점 ID")
	private Long franchiseId;

	@Schema(description = "가맹점명")
	private String franchiseName;

	@Schema(description = "고객 ID, 다수일 경우 \"|\" 으로 join 되어있음")
	private String customerIdString;

	@Schema(description = "고객명 목록")
	private List<String> customerNameList;

	@Schema(description = "수신번호(발송 시 기준: 기본 연락처, 없으면 첫 번호)")
	private String receiverNumber;

	@Schema(description = "SMS 타입 R : 예약(Reservation), D : 상담(Discussion), C : 기기점검(Check), W : 보증만료(Warranty end)")
	private String type;

	@Schema(description = "예약 문자 발생한 참조 ID, R -> 예약, D -> 상담, C,W -> 판매")
	private Long refId;

	@Schema(description = "등록일시")
	private LocalDateTime createdAt;

	@Schema(description = "발송예정일시")
	private LocalDateTime reserveAt;

	@Schema(description = "삭제일시")
	private LocalDateTime deletedAt;

	@Schema(description = "발송 채널: S=SMS, K=카카오 알림톡")
	private String sendChannel;

	@Schema(description = "삭제 여부")
	private Boolean deleteFlag;
}
