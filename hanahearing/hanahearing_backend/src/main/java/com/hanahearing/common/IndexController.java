package com.hanahearing.common;


import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class IndexController {

	private static final String INDEX = "index";

	// TODO: 메뉴 페이지 url 추가 시, SecurityConfig 및 front RouterConfig에도 추가해줘야함
	@GetMapping(value = {"/",
			"/login",
			"/login/**",
			"/publish/**",
			"/dashboard/**",
			"/customer/**",
			"/schedule/**",
			"/schedule",
			"/order/**",
			"/deposit/**",
			"/product/**",
			"/incoming/**",
			"/franchise/**",
			"/bill/**",
			"/account/**",
			"/tax/**",
			"/sms/**",
			"/statistics/**",
			"/setup/**",
			"/revenues/**",
			"/policy/**",
			"/board/**",
			"/sales/**",
			"/returns/**",
			"/insurance/**",
			"/repair/**",
            "/inquiry_privacy/**",
            "/trial/**",
            "/trial",
            "/hq_invoice/**",
            "/hq_invoice",
			"/inventory/**",
            "/inventory",
			"/hq_processing",
			"/hq_processing/**",
			"/incentive",
			"/incentive/**",
			"/mobile/**",
			"/member_term/**",
			"/app",
			"/app/**",
			"/service-journey-rollback"
	})
	public String root() {
		return INDEX;
	}

}
