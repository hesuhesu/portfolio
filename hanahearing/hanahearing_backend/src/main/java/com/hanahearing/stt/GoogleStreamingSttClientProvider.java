package com.hanahearing.stt;

import com.google.api.gax.core.FixedCredentialsProvider;
import com.google.auth.oauth2.GoogleCredentials;
import com.google.cloud.speech.v2.SpeechClient;
import com.google.cloud.speech.v2.SpeechSettings;
import jakarta.annotation.PreDestroy;
import java.io.IOException;
import java.io.InputStream;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

/** 스트리밍 STT용 SpeechClient 단일 인스턴스(세션마다 생성 시 연결 지연 큼). */
@Component
@Slf4j
public class GoogleStreamingSttClientProvider {

	private final Object lock = new Object();
	private volatile SpeechClient speechClient;

	@Value("${google.cloud.location:global}")
	private String location;

	public SpeechClient getClient() throws IOException {
		SpeechClient local = speechClient;
		if (local != null) {
			return local;
		}
		synchronized (lock) {
			if (speechClient == null) {
				speechClient = createClient();
				log.info("[streaming-stt] SpeechClient initialized. location={}", location);
			}
			return speechClient;
		}
	}

	private SpeechClient createClient() throws IOException {
		InputStream is = getClass().getClassLoader().getResourceAsStream("gcs2.json");
		if (is == null) {
			throw new IllegalStateException("gcs2.json not found");
		}
		GoogleCredentials credentials = GoogleCredentials.fromStream(is);
		String sttLocation = location == null ? "global" : location.trim();
		SpeechSettings.Builder builder = SpeechSettings.newBuilder()
				.setCredentialsProvider(FixedCredentialsProvider.create(credentials));
		if (!sttLocation.isBlank() && !"global".equalsIgnoreCase(sttLocation)) {
			builder.setEndpoint(sttLocation + "-speech.googleapis.com:443");
		}
		return SpeechClient.create(builder.build());
	}

	@PreDestroy
	public void shutdown() {
		SpeechClient local = speechClient;
		speechClient = null;
		if (local != null) {
			try {
				local.close();
			} catch (Exception e) {
				log.warn("[streaming-stt] SpeechClient close error", e);
			}
		}
	}
}
