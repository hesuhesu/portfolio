package com.hanahearing.van.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static org.assertj.core.api.Assertions.assertThat;

class ContentSuffixRegexTest {

	private static final Pattern CONTENT_SUFFIX_PATTERN = Pattern.compile(
			"(.*?)( 외 \\d+개)?( (?:판매|체험 (?:선수금|상품 판매 \\d+차))( 취소\\([^)]+ 건\\))?)$"
	);

	@ParameterizedTest
	@CsvSource({
			// content, customerName, expectedSuffix
			"홍길순 테스트상품001 판매, 홍길순,  판매",
			"송의분 테스트0511 외 1개 판매, 송의분,  판매",
			"테스팅 테스트0511 체험 선수금, 테스팅,  체험 선수금",
			"테스팅 테스트0511 체험 상품 판매 1차, 테스팅,  체험 상품 판매 1차",
			"테스팅 테스트0511-1 체험 상품 판매 1차 취소(2026-06-26 09:23 건), 테스팅,  체험 상품 판매 1차 취소(2026-06-26 09:23 건)",
			"금씨 테스트0511-1 판매 취소(2026-05-21 10:58 건), 금씨,  판매 취소(2026-05-21 10:58 건)",
			"보청기구매 기타판매_과세 판매, 보청기구매,  판매",
			"공임무 영세 결제 테스트_오디스랩 판매, 공임무,  판매",
			"체험테스트 기타판매_영세(배터리) 체험 선수금, 체험테스트,  체험 선수금",
			"체험테스트 리튬 배터리 체험 선수금, 체험테스트,  체험 선수금",
			"박우룡 영세 결제 테스트_오디스랩 체험 선수금, 박우룡,  체험 선수금",
			"히어닷컴 김주원(윤옥순) 기타판매_영세(배터리) 판매, 히어닷컴,  판매",
	})
	void shouldExtractSuffix(String content, String customerName, String expectedSuffix) {
		String afterCustomer = content.substring(customerName.length());
		Matcher m = CONTENT_SUFFIX_PATTERN.matcher(afterCustomer);
		assertThat(m.find()).isTrue();
		assertThat(m.group(3)).isEqualTo(expectedSuffix);
	}
}
