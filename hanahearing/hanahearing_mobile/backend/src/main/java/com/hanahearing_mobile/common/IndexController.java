package com.hanahearing_mobile.common;


import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/** SPA 진입 — build-react.bat가 index.html을 templates/에 둠(메인 백엔드와 동일) */
@Controller
public class IndexController {

	@GetMapping(value = {
//			"/error",
			"/",
			"/index.html",
//			"/not_found",

			// frontend — RouterConfig (신규 SPA 경로 추가 시 SecurityConfig FRONTEND_URL_LIST 동기화)
			// 정적 리소스(/css/**, /js/**, /assets/** 등)는 IndexController 대상 아님 — SecurityConfig FRONTEND_URL_LIST만
			"/splash",
			"/splash/**",
			"/login",
			"/login/**",
			"/login/otp",
			"/login/listening-record",
			"/login/listening-record/complete",
			"/login/listening-record/free-comment",
			"/login/fitting-guide",
			"/listening-record",
			"/listening-record/**",
			"/home",
			"/home/**",
			"/home/point",
			"/home/listening-record",
			"/home/listening-record/survey",
			"/home/listening-record/free-comment",
			"/home/listening-record/complete",
			"/home/listening-record/practice",
			"/home/listening-record/practice/complete",
			"/home/listening-record/practice/free-comment",
			"/home/listening-record/fitting-guide",
			"/mycare_journey",
			"/mycare_document",
			"/mycare_document_modal",
			"/myhearing",
			"/myhearing/**",
			"/ema",
			"/ema/**",
			"/publish",
			"/publish/**",
	})
	public String forward() {
		// forward: 는 FORWARD 디스패치로 Security 필터가 재진입 → StackOverflow 유발 가능
		return "index";
	}

}
