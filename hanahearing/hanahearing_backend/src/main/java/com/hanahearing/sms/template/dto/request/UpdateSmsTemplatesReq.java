package com.hanahearing.sms.template.dto.request;

import com.hanahearing.domain.SmsTemplates;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
@Schema(name = "sms 저장 문구 수정 req")
public class UpdateSmsTemplatesReq {

	@Schema(description = "내용")
	@NotNull(message = "문구 내용은 null일 수 없습니다.")
	private String content;

	@NotNull(message = "제목은 null일 수 없습니다.")
	private String title;

	/// 팩토리 메소드 패턴
	public SmsTemplates toEntity(SmsTemplates originSmsTemplates) {
		return SmsTemplates.builder()
				.smsTemplatesId(originSmsTemplates.getSmsTemplatesId())
				.franchiseId(originSmsTemplates.getFranchiseId())
				.smsType(originSmsTemplates.getSmsType())
				.content(this.getContent())
				.title(this.getTitle())
				.updatedAt(originSmsTemplates.getUpdatedAt())
				.createdAt(originSmsTemplates.getCreatedAt())
				.deletedAt(originSmsTemplates.getDeletedAt())
				.isDeleted(originSmsTemplates.getIsDeleted())
				.build();
	}
}
