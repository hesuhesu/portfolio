package com.hanahearing.sms.kakao.brand.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CreateBrandTemplateRequest {

	@Schema(description = "생성할 템플릿 유형 (값: TEXT)", example = "TEXT")
	@NotBlank
	private String templateType;

	@Schema(description = "템플릿 이름", example = "예약 안내 템플릿")
	@NotBlank
	private String templateName;

	@Schema(description = "성인 여부 (Y or N, 기본 N)", example = "N")
	private String adult;

	@Schema(description = "템플릿 본문 텍스트", example = "안녕하세요 #{고객명}님")
	@NotBlank
	private String templateContent;

	@Schema(description = "템플릿 버튼 목록 (JSON 문자열로 직렬화하여 Aligo 전달)")
	private List<BrandButton> templateButton;

	@Schema(description = "템플릿 쿠폰 (JSON 문자열로 직렬화하여 Aligo 전달)")
	private BrandCoupon templateCoupon;

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class BrandButton {

		@Schema(description = "버튼명", example = "바로가기")
		private String name;

		@Schema(description = "링크 타입 (AC: 채널추가, DS: 배송조회, WL: 웹링크, AL: 앱링크, BK: 봇키워드, MD: 메시지전달)",
			example = "WL")
		private String linkType;

		@Schema(description = "모바일 웹링크 주소 (WL일 때 필수)")
		private String linkM;

		@Schema(description = "PC 웹링크 주소 (WL일 때 필수)")
		private String linkP;

		@Schema(description = "iOS 앱링크 주소 (AL일 때 필수)")
		private String linkI;

		@Schema(description = "Android 앱링크 주소 (AL일 때 필수)")
		private String linkA;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class BrandCoupon {

		@Schema(description = "쿠폰 제목 (type1~type5 고정 문자열)", example = "type1")
		private String title;

		@Schema(description = "쿠폰 설명 (최대 12자, WIDE 계열은 최대 18자)")
		private String description;

		@Schema(description = "모바일 웹링크 주소")
		private String linkM;

		@Schema(description = "PC 웹링크 주소")
		private String linkP;

		@Schema(description = "iOS 앱링크 주소")
		private String linkI;

		@Schema(description = "Android 앱링크 주소")
		private String linkA;
	}
}
