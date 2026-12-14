package com.hanahearing.sms.kakao.brand;

import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
@Slf4j
public class BrandApiInitializer {

	@Value("${sms.brand.template-create-url}")
	private String brandTemplateCreateUrl;
	@Value("${sms.brand.template-list-url}")
	private String brandTemplateListUrl;
	@Value("${sms.brand.send-url}")
	private String brandSendUrl;

	private static String BRAND_TEMPLATE_CREATE_URL;
	private static String BRAND_TEMPLATE_LIST_URL;
	private static String BRAND_SEND_URL;

	public static String getBrandTemplateCreateUrl() {
		return BRAND_TEMPLATE_CREATE_URL;
	}

	public static String getBrandTemplateListUrl() {
		return BRAND_TEMPLATE_LIST_URL;
	}

	public static String getBrandSendUrl() {
		return BRAND_SEND_URL;
	}

	@PostConstruct
	public void brandValueInit() {
		BRAND_TEMPLATE_CREATE_URL = brandTemplateCreateUrl;
		BRAND_TEMPLATE_LIST_URL = brandTemplateListUrl;
		BRAND_SEND_URL = brandSendUrl;
		log.info("Brand Message API config initialized. createUrl={}, listUrl={}, sendUrl={}",
			BRAND_TEMPLATE_CREATE_URL, BRAND_TEMPLATE_LIST_URL, BRAND_SEND_URL);
	}
}
