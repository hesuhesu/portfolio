package com.hanahearing.sms.aligo;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class AligoApiUrlManager {

	@Value("${sms.aligo.api-key}")
	private String aligoApiKey;

	@Value("${sms.aligo.identifier}")
	private String identifier;

	@Value("${sms.aligo.send-url}")
	private String sendUrl;

	@Value("${sms.aligo.send-mass-url}")
	private String sendMassUrl;

	@Value("${sms.aligo.list-url}")
	private String listUrl;

	@Value("${sms.aligo.sems-list-url}")
	private String smsListUrl;

	@Value("${sms.aligo.remain-url}")
	private String remainUrl;

	@Value("${sms.aligo.cancel-url}")
	private String cancelUrl;

	private static String ALIGO_API_KEY;

	public static String getAligoApiKey() {
		return ALIGO_API_KEY;
	}

	private static String ALIGO_IDENTIFIER;

	public static String getAligoIdentifier() {
		return ALIGO_IDENTIFIER;
	}

	private static String ALIGO_SEND_URL;

	public static String getAligoSendUrl() {
		return ALIGO_SEND_URL;
	}

	private static String ALIGO_LIST_URL;

	public static String getAligoListUrl() {
		return ALIGO_LIST_URL;
	}

	private static String ALIGO_SMS_LIST_URL;

	public static String getAligoSmsListUrl() {
		return ALIGO_SMS_LIST_URL;
	}

	private static String ALIGO_REMAIN_URL;

	public static String getAligoRemainUrl() {
		return ALIGO_REMAIN_URL;
	}

	private static String ALIGO_CANCEL_URL;

	public static String getAligoCancelUrl() {
		return ALIGO_CANCEL_URL;
	}

	@PostConstruct
	public void aligoValueInit() {
		ALIGO_API_KEY = aligoApiKey;
		ALIGO_IDENTIFIER = identifier;
		ALIGO_SEND_URL = sendUrl;
		ALIGO_LIST_URL = listUrl;
		ALIGO_SMS_LIST_URL = smsListUrl;
		ALIGO_REMAIN_URL = remainUrl;
		ALIGO_CANCEL_URL = cancelUrl;
	}
}
