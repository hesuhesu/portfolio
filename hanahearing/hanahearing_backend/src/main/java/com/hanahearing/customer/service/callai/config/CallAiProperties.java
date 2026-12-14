package com.hanahearing.customer.service.callai.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;

/** 통화 AI 분류: LLM(Claude)·HTTP 재시도·복구 스케줄 설정 */
@Data
@ConfigurationProperties(prefix = "call-ai")
public class CallAiProperties {

	private Recovery recovery = new Recovery();
	private Retry retry = new Retry();
	private Llm llm = new Llm();
	/** GPT 분류 직전 주입하는 기존 상담 카드 요약 상한 */
	private ConsultationSummary consultationSummary = new ConsultationSummary();
	/** 미등록 고객 문의 기록 → 구글 시트 자동 등록 */
	private GoogleSheets googleSheets = new GoogleSheets();

	@Data
	public static class Recovery {
		/** Stale CLASSIFYING 판정: gpt_requested_at 이 이 분 수보다 오래되면 READY 로 되돌림 */
		private int staleClassifyingAfterMinutes = 15;
		private boolean enabled = true;
		/** Spring @Scheduled cron */
		private String schedulerCron = "0 */2 * * * *";
		private int batchSize = 20;
		/** call_ai_classification_result.retry_count 상한(미만일 때만 재시도) */
		private int maxRetryCount = 10;
	}

	@Data
	public static class Retry {
		private int maxAttempts = 4;
		private long initialBackoffMs = 500L;
		private long maxBackoffMs = 10000L;
	}

	@Data
	public static class ConsultationSummary {
		/** 요약에 포함할 최근 상담 카드 최대 개수 */
		private int maxCards = 5;
	}

	@Data
	public static class GoogleSheets {
		private boolean enabled = false;
		private String spreadsheetId = "";
		private String sheetName = "";
		/** Service Account JSON 키 파일 경로 (classpath: 또는 file:) */
		private String credentialsFile = "";
	}

	@Data
	public static class Llm {
		/** 통화 AI 분류 프롬프트 버전(DB·로그) */
		private String promptVersion = "v1.1-reserve-purpose-11";
		/** 통화 AI Claude 모델(Opus). API 키는 consultation.cap.claude-api-key 공용 */
		private String claudeModel = "claude-opus-4-8";
		private long claudeReadTimeoutMs = 300_000L;
	}
}
