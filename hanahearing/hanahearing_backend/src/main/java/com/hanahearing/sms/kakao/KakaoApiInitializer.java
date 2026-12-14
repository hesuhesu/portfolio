package com.hanahearing.sms.kakao;

import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
@Slf4j
public class KakaoApiInitializer {

	@Value("${sms.kakao.send-url}")
	private String kakaoSendUrl;
	@Value("${sms.kakao.template-list-url}")
	private String kakaoTemplateListUrl;
	@Value("${sms.kakao.cancel-url}")
	private String kakaoCancelUrl;
	@Value("${sms.kakao.sender-franchise-id}")
	private Long senderFranchiseId;

	private static String KAKAO_SEND_URL;
	private static String KAKAO_TEMPLATE_LIST_URL;
	private static String KAKAO_CANCEL_URL;
	private static Long SENDER_FRANCHISE_ID;

	public static String getKakaoSendUrl() {
		return KAKAO_SEND_URL;
	}

	public static String getKakaoTemplateListUrl() {
		return KAKAO_TEMPLATE_LIST_URL;
	}

	public static String getKakaoCancelUrl() {
		return KAKAO_CANCEL_URL;
	}

	public static Long getSenderFranchiseId() {
		return SENDER_FRANCHISE_ID;
	}

	@PostConstruct
	public void kakaoValueInit() {
		KAKAO_SEND_URL = kakaoSendUrl;
		KAKAO_TEMPLATE_LIST_URL = kakaoTemplateListUrl;
		KAKAO_CANCEL_URL = kakaoCancelUrl;
		SENDER_FRANCHISE_ID = senderFranchiseId;
		log.info("Kakao API config initialized. sendUrl={}, cancelUrl={}, senderFranchiseId={}",
			KAKAO_SEND_URL, KAKAO_CANCEL_URL, SENDER_FRANCHISE_ID);
	}
}
