package com.hanahearing.sms.template.dto.response;

import com.hanahearing.domain.SmsTemplates;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
@Schema(name = "sms 저장 문구 조회 res")
public class FindSmsTemplatesRes {

	@Schema(description = "SMS 템플릿 ID")
	private Integer smsTemplatesId;

	@Schema(description = "SMS 타입 R : 예약, D : 상담, C/C2 : 기기점검(판매/체험), W/W2 : 보증만료(판매/체험), N : 신규상담, B : 생일, S : 만족도조사, E : T기간만료")
	private String smsType;

	@Schema(description = "내용")
	private String content;

	@Schema(description = "제목")
	private String title;

	/// 팩토리 메소드 패턴
	public static List<FindSmsTemplatesRes> fromEntities(List<SmsTemplates> smsTemplatesList) {
		List<FindSmsTemplatesRes> res = new ArrayList<>();

		for (int i = 0; i < smsTemplatesList.size(); i++) {
			SmsTemplates smsTemplates = smsTemplatesList.get(i);
			res.add(FindSmsTemplatesRes.fromEntity(smsTemplates));
		}

		return res;
	}

	/// 팩토리 메소드 패턴
	public static FindSmsTemplatesRes fromEntity(SmsTemplates smsTemplates) {
		return FindSmsTemplatesRes.builder()
				.smsTemplatesId(smsTemplates.getSmsTemplatesId())
				.smsType(smsTemplates.getSmsType())
				.content(smsTemplates.getContent())
				.title(smsTemplates.getTitle())
				.build();
	}

	/// 팩토리 메소드 패턴
	private static String titleConverter(String smsType) {
		if (smsType.equals("R")) {
			return "예약 발송";
		} else if (smsType.equals("D")) {
			return "상담 발송";
		} else if (smsType.equals("C") || smsType.equals("C2")) {
			return "기기 점검 발송";
		} else if (smsType.equals("W") || smsType.equals("W2")) {
			return "보증 만료 발송";
		} else if (smsType.equals("S")) {
			return "만족도 조사 발송";
		} else if (smsType.equals("E")) {
			return "T 기간 만료 발송";
		} else {
			return "기타 발송";
		}
	}
}
