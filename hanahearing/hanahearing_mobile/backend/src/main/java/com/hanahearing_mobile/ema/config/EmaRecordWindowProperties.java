package com.hanahearing_mobile.ema.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

/** EMA 청취기록 — 수신 후 기록 가능 시간(1시간) 검증 on/off */
@Data
@Component
@ConfigurationProperties(prefix = "ema.record-window")
public class EmaRecordWindowProperties {

	/** false면 수신 시각 이후 당일 내 언제든 기록 가능(개발·테스트용)
	 * 프로필에 ema.record-window.enforced
	 * 프로필에 없으면 현재 값 적용됨 */
	private boolean enforced = true;

	/** 수신 시각 도래 후 기록 가능 시간(분). 기본 60분
	 * 프로필에 ema.record-window.duration-minutes
	 * 프로필에 없으면 현재 값 적용됨 */
	private long durationMinutes = 60;
}
