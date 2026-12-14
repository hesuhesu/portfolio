package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
@Schema(name = "sms 저장 문구 상세 조회 req")
public class SmsTemplates {

	@Schema(description = "SMS 템플릿 ID")
	private Integer smsTemplatesId;

	@Schema(description = "제목")
	private String title;

	@Schema(description = "SMS 타입 R : 예약(Reservation), D : 상담(Discussion), C : 기기점검(Check), W : 보증만료(Warranty end)")
	private String smsType;

	@Schema(description = "내용")
	private String content;

	@Schema(description = "프랜차이즈 ID")
	private Integer franchiseId;

	@Schema(description = "생성 일시")
	private LocalDateTime createdAt;

	@Schema(description = "수정 일시")
	private LocalDateTime updatedAt;

	@Schema(description = "삭제 여부")
	private Boolean isDeleted;

	@Schema(description = "삭제 일시")
	private LocalDateTime deletedAt;
}