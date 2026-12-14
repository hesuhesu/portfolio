package com.hanahearing.config;

import com.baroservice.api.BarobillApiProfile;
import com.baroservice.api.BarobillApiService;
import java.net.MalformedURLException;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class BarobillConfig {

	@Value("${spring.profiles.active:local}")
	private String activeProfile;

	@Bean
	public BarobillApiService barobillApiService() throws MalformedURLException {
		BarobillApiProfile profile = "prod".equals(activeProfile)
				? BarobillApiProfile.RELEASE
				: BarobillApiProfile.TESTBED;

		return new BarobillApiService(profile);
	}
}
