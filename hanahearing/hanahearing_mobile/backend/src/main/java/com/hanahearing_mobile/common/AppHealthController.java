package com.hanahearing_mobile.common;

import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** 배포·프록시 확인용 — 로그의 spring.application.name과 동일한 값 반환 */
@RestController
@RequestMapping("/api/health")
public class AppHealthController {

	@Value("${spring.application.name}")
	private String applicationName;

	@GetMapping
	public Map<String, String> health() {
		return Map.of(
				"app", applicationName,
				"status", "ok");
	}
}
