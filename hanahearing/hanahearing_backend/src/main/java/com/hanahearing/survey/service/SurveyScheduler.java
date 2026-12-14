package com.hanahearing.survey.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.scheduling.annotation.Scheduled;

@Configuration
@Profile("!staging")
@RequiredArgsConstructor
@Slf4j
public class SurveyScheduler {

	private final SurveyService surveyService;

	/**
	 * 매일 0시에 종료일이 지난 설문을 완료 상태로 변경
	 */
	@Scheduled(cron = "0 1 0 * * *")
	public void completeExpiredSurveys() {
		log.info("설문 만료 처리 스케줄러 실행");
		surveyService.completeExpiredSurveys();
	}
}
