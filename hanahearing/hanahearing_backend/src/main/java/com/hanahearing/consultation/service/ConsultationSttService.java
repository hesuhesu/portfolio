package com.hanahearing.consultation.service;

import com.google.api.gax.core.FixedCredentialsProvider;
import com.google.api.gax.longrunning.OperationFuture;
import com.google.api.gax.longrunning.OperationTimedPollAlgorithm;
import com.google.api.gax.retrying.RetrySettings;
import com.google.api.gax.rpc.ApiException;
import com.google.auth.oauth2.GoogleCredentials;
import com.google.auth.oauth2.ServiceAccountCredentials;
import com.google.cloud.storage.BlobId;
import com.google.cloud.storage.BlobInfo;
import com.google.cloud.storage.Storage;
import com.google.cloud.storage.StorageException;
import com.google.cloud.storage.StorageOptions;
import com.google.cloud.speech.v2.AutoDetectDecodingConfig;
import com.google.cloud.speech.v2.BatchRecognizeFileMetadata;
import com.google.cloud.speech.v2.BatchRecognizeFileResult;
import com.google.cloud.speech.v2.BatchRecognizeRequest;
import com.google.cloud.speech.v2.BatchRecognizeResponse;
import com.google.cloud.speech.v2.InlineOutputConfig;
import com.google.cloud.speech.v2.OperationMetadata;
import com.google.cloud.speech.v2.RecognitionFeatures;
import com.google.cloud.speech.v2.RecognitionConfig;
import com.google.cloud.speech.v2.RecognitionOutputConfig;
import com.google.cloud.speech.v2.RecognizeRequest;
import com.google.cloud.speech.v2.RecognizeResponse;
import com.google.cloud.speech.v2.SpeechClient;
import com.google.cloud.speech.v2.SpeechRecognitionResult;
import com.google.cloud.speech.v2.SpeechSettings;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.stt.SttSpeechAdaptationBuilder;
import java.io.IOException;
import java.io.InputStream;
import java.time.Duration;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

/** 상담 화면용 통화 녹음 STT (Google Speech-to-Text V2, GCS URI). */
@Service
@Slf4j
@RequiredArgsConstructor
public class ConsultationSttService {

	private final SttSpeechAdaptationBuilder sttSpeechAdaptationBuilder;

	private static final Pattern FFMPEG_DURATION_PATTERN = Pattern.compile(
			"Duration:\\s*(\\d+):(\\d+):(\\d+(?:\\.\\d+)?)");

	private static final Set<String> ALLOWED_EXT = Set.of(
			"flac", "mp3", "mp4", "mpeg", "mpga", "m4a", "ogg", "wav", "webm");

	@Value("${google.cloud.project-id:}")
	private String projectId;

	@Value("${google.cloud.location:global}")
	private String location;

	@Value("${google.cloud.recognizer-id:}")
	private String recognizerId;

	@Value("${google.cloud.credentials-file:classpath:gcs2.json}")
	private Resource googleCredentialsFile;

	@Value("${consultation.stt.max-file-bytes:524288000}")
	private long consultationSttMaxFileBytes;

	/** 동기 recognize 허용 최대 바이트(초과·1분 이상이면 batch). */
	@Value("${consultation.stt.sync-max-bytes:10485760}")
	private long consultationSttSyncMaxBytes;

	/** 동기 recognize 허용 최대 재생 시간(초). 이상(≥)이면 batch. */
	@Value("${consultation.stt.sync-max-seconds:60}")
	private double consultationSttSyncMaxSeconds;

	@Value("${consultation.stt.gcs.bucket:}")
	private String consultationSttGcsBucket;

	@Value("${consultation.stt.gcs.object-prefix:consultation-stt-audio/}")
	private String consultationSttGcsObjectPrefix;

	/**
	 * Batch STT LRO 대기: {@code future.get} 한도와 gRPC LRO 폴링 총 시간에 함께 사용한다.
	 */
	@Value("${consultation.stt.batch-timeout-minutes:60}")
	private int consultationSttBatchTimeoutMinutes;

	/** Batch LRO 폴링: 첫 간격(ms). 작을수록 완료 직후 응답이 빨라짐(기본 500ms). */
	@Value("${consultation.stt.batch-poll-initial-delay-millis:500}")
	private int consultationSttBatchPollInitialDelayMillis;

	/** Batch LRO 폴링 간격 배수(기본 1.25). */
	@Value("${consultation.stt.batch-poll-multiplier:1.25}")
	private double consultationSttBatchPollMultiplier;

	/** Batch LRO 폴링 간격 상한(초). */
	@Value("${consultation.stt.batch-poll-max-delay-seconds:20}")
	private int consultationSttBatchPollMaxDelaySeconds;

	/** 동기 {@code recognize}(GCS URI) RPC 총 타임아웃. 긴 통화에 맞게 기본 60분. */
	@Value("${consultation.stt.grpc.recognize-total-timeout-minutes:60}")
	private int consultationSttGrpcRecognizeTotalTimeoutMinutes;

	/** {@code batchRecognize} 호출(작업 제출) unary RPC 총 타임아웃. */
	@Value("${consultation.stt.grpc.batch-submit-total-timeout-minutes:15}")
	private int consultationSttGrpcBatchSubmitTotalTimeoutMinutes;

	/**
	 * ffmpeg 실행 파일 경로.
	 * 비우면 OS별로 {@code resources/exe/ffmpeg.exe}(Windows) 또는 {@code resources/exe/ffmpeg}(Linux·기타) 내장본을 쓰고,
	 * 없으면 PATH의 {@code ffmpeg}. 서버에서 고정 경로를 쓰려면 {@code /usr/bin/ffmpeg} 등으로 지정.
	 */
	@Value("${consultation.stt.ffmpeg-command:}")
	private String consultationSttFfmpegCommand;

	/** 내장 ffmpeg를 임시 파일로 풀어 둔 절대 경로(최초 1회). */
	private volatile String extractedBundledFfmpegPath;
	/** consultation.stt.ffmpeg-command=classpath:... 형태를 임시 파일로 푼 절대 경로(최초 1회). */
	private volatile String extractedConfiguredClasspathFfmpegPath;

	@Value("${consultation.stt.ffmpeg-timeout-seconds:600}")
	private int consultationSttFfmpegTimeoutSeconds;

	/** 현장녹음 정지 후 chirp_2 + phrase boost 보정 STT */
	@Value("${consultation.stt.refine.enabled:true}")
	private boolean consultationSttRefineEnabled;

	@Value("${consultation.stt.refine.model:chirp_2}")
	private String consultationSttRefineModel;

	@Value("${consultation.stt.refine.location:asia-southeast1}")
	private String consultationSttRefineLocation;

	@Value("${consultation.stt.refine.recognizer-id:_}")
	private String consultationSttRefineRecognizerId;

	public String transcribeAudio(MultipartFile file) {
		return transcribeAudio(file, false);
	}

	/** 레거시: telephony 녹음 종료 후 chirp_2 + phrase boost 음성 재전사 (/audio/refine). */
	public String transcribeAudioRefine(MultipartFile file) {
		if (!consultationSttRefineEnabled) {
			log.info("[consultation-stt] refine disabled, falling back to default STT");
			return transcribeAudio(file);
		}
		return transcribeAudio(file, true);
	}

	private String transcribeAudio(MultipartFile file, boolean refine) {
		if (file == null || file.isEmpty()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST, " 음성 파일이 비어 있습니다.");
		}
		long maxBytes = Math.max(1L, consultationSttMaxFileBytes);
		if (file.getSize() > maxBytes) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" 음성 파일은 " + maxBytes + "바이트(약 "
							+ String.format("%.2f", maxBytes / (1024.0 * 1024.0))
							+ "MB) 이하여야 합니다.");
		}
		String ext = extensionOf(file.getOriginalFilename());
		if (ext == null || !ALLOWED_EXT.contains(ext)) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" 지원 형식: " + String.join(", ", ALLOWED_EXT));
		}
		if (projectId == null || projectId.isBlank()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" Google STT를 쓰려면 서버 설정 google.cloud.project-id 를 넣어주세요.");
		}
		if (!StringUtils.hasText(consultationSttGcsBucket)) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" GCS 버킷이 필요합니다. consultation.stt.gcs.bucket(또는 CONSULTATION_STT_GCS_BUCKET)을 설정하세요.");
		}

		String sttLocation = refine ? resolveRefineLocation() : location;
		String effectiveRecognizerId = refine ? consultationSttRefineRecognizerId : recognizerId;
		String recognizer = buildRecognizerResource(sttLocation, effectiveRecognizerId);
		String model = refine ? consultationSttRefineModel.trim() : "long";

		byte[] audioBytes = readUploadBytes(file);
		if (audioBytes.length > maxBytes) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" 음성 파일은 " + maxBytes + "바이트 이하여야 합니다.");
		}
		log.info("[consultation-stt] audio bytes read. refine={}, originalName={}, reportedSize={}, actualBytes={}",
				refine, file.getOriginalFilename(), file.getSize(), audioBytes.length);

		byte[] audioForStt;
		String gcsSuffix;
		String gcsContentType;
		if ("flac".equalsIgnoreCase(ext)) {
			audioForStt = audioBytes;
			gcsSuffix = ".flac";
			gcsContentType = "audio/flac";
		} else {
			log.info("[consultation-stt] transcoding {} to FLAC via ffmpeg", ext);
			audioForStt = transcodeToFlac(audioBytes, ext);
			gcsSuffix = ".flac";
			gcsContentType = "audio/flac";
		}
		if (audioForStt.length > maxBytes) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" 변환 후 오디오 크기가 " + maxBytes + "바이트를 초과합니다. 더 짧은 녹음이나 다른 형식을 사용해 주세요.");
		}
		log.info("[consultation-stt] audio for STT. ext={}, sttBytes={}, gcsSuffix={}", ext, audioForStt.length, gcsSuffix);

		GoogleCredentials credentials;
		try {
			credentials = loadCredentials();
		} catch (IOException e) {
			log.error("[consultation-stt] credentials load failed", e);
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" Google 자격 증명을 불러오지 못했습니다.");
		}

		Storage storage = StorageOptions.newBuilder()
				.setCredentials(credentials)
				.setProjectId(projectId)
				.build()
				.getService();

		BlobId gcsBlobId = null;
		try (SpeechClient speechClient = createSpeechClient(credentials, sttLocation)) {
			gcsBlobId = uploadToGcs(storage, audioForStt, gcsSuffix, gcsContentType);
			String gsUri = toGsUri(gcsBlobId);
			log.info("[consultation-stt] gcs uploaded. gsUri={}, refine={}", gsUri, refine);

			RecognitionConfig.Builder configBuilder = RecognitionConfig.newBuilder()
					.setAutoDecodingConfig(AutoDetectDecodingConfig.newBuilder().build())
					.addLanguageCodes("ko-KR")
					.setModel(model);
			if (refine) {
				configBuilder.setFeatures(
						RecognitionFeatures.newBuilder()
								.setEnableAutomaticPunctuation(true)
								.build()
				);
				sttSpeechAdaptationBuilder.applyTo(configBuilder);
			}
			RecognitionConfig config = configBuilder.build();

			log.info("[consultation-stt] profile. refine={}, model={}, location={}, recognizer={}",
					refine, model, sttLocation, recognizer);

			long syncMaxBytes = Math.max(1L, consultationSttSyncMaxBytes);
			double syncMaxSeconds = Math.max(1.0, consultationSttSyncMaxSeconds);
			double durationSec = probeAudioDurationSeconds(audioForStt, gcsSuffix);
			boolean useBatch = shouldUseBatchRecognize(
					audioForStt.length, durationSec, syncMaxBytes, syncMaxSeconds);

			String transcript;
			if (useBatch) {
				log.info(
						"[consultation-stt] using batchRecognize (bytes={}, durationSec={}, syncLimits={}bytes/{}s)",
						audioForStt.length, durationSec, syncMaxBytes, syncMaxSeconds);
				transcript = transcribeWithBatchRecognize(speechClient, recognizer, config, gsUri);
			} else {
				log.info(
						"[consultation-stt] using sync recognize (bytes={}, durationSec={}, syncLimits={}bytes/{}s)",
						audioForStt.length, durationSec, syncMaxBytes, syncMaxSeconds);
				RecognizeRequest request = RecognizeRequest.newBuilder()
						.setRecognizer(recognizer)
						.setConfig(config)
						.setUri(gsUri)
						.build();
				RecognizeResponse response = speechClient.recognize(request);
				transcript = joinSpeechResults(response.getResultsList());
			}
			if (transcript.isBlank()) {
				throw new CommonException(ExceptionCode.INVALID_REQUEST,
						" Google STT 결과가 비어 있습니다.");
			}
			return transcript;
		} catch (CommonException e) {
			throw e;
		} catch (StorageException e) {
			if (e.getCode() == 404) {
				log.error("[consultation-stt] gcs bucket missing or not found. bucket={}", consultationSttGcsBucket, e);
				throw new CommonException(ExceptionCode.INVALID_REQUEST,
						" GCS 버킷이 없습니다. GCP에서 버킷 \""
								+ consultationSttGcsBucket
								+ "\" 을 생성하거나, 기존 버킷 이름으로 consultation.stt.gcs.bucket 을 수정하세요.");
			}
			if (e.getCode() == 403) {
				log.error("[consultation-stt] gcs permission denied. bucket={}", consultationSttGcsBucket, e);
				throw new CommonException(ExceptionCode.INVALID_REQUEST,
						" GCS 권한이 없습니다(403). gcs2.json 서비스 계정에 버킷 \""
								+ consultationSttGcsBucket
								+ "\" 에 「Storage 객체 관리자」(roles/storage.objectAdmin) 권장 "
								+ "(업로드·전사 후 삭제에 create/delete 필요). "
								+ "콘솔: 버킷 → 권한 → 주 구성원 추가 → 해당 서비스 계정");
			}
			log.error("[consultation-stt] gcs operation failed. code={}", e.getCode(), e);
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" GCS 처리 실패(" + e.getCode() + "): "
							+ (e.getMessage() != null ? e.getMessage() : "상세 없음"));
		} catch (ApiException e) {
			String status = e.getStatusCode() != null ? String.valueOf(e.getStatusCode().getCode()) : "UNKNOWN";
			String detail = e.getMessage() != null ? e.getMessage() : "상세 메시지 없음";
			log.error("[consultation-stt] google api failed. status={}, recognizer={}", status, recognizer, e);
			throw new CommonException(
					ExceptionCode.INVALID_REQUEST,
					" Google STT 호출 실패(" + status + "): " + detail
			);
		} catch (Exception e) {
			String detail = e.getMessage() != null ? e.getMessage() : "상세 메시지 없음";
			log.error("[consultation-stt] google stt failed. recognizer={}, detail={}", recognizer, detail, e);
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" Google STT 처리 중 오류가 발생했습니다. (" + detail + ")");
		} finally {
			if (gcsBlobId != null) {
				try {
					storage.delete(gcsBlobId);
					log.debug("[consultation-stt] gcs object deleted. {}", gcsBlobId);
				} catch (Exception e) {
					log.warn("[consultation-stt] gcs delete failed. blobId={}", gcsBlobId, e);
				}
			}
		}
	}

	/** GCS에 업로드할 바이트와 확장자·Content-Type을 맞춘다(WAV/FLAC 원본 또는 ffmpeg FLAC 변환본). */
	private BlobId uploadToGcs(Storage storage, byte[] audioBytes, String suffix, String contentType) {
		String prefix = normalizeObjectPrefix(consultationSttGcsObjectPrefix);
		String objectName = prefix + UUID.randomUUID() + suffix;
		BlobId blobId = BlobId.of(consultationSttGcsBucket.trim(), objectName);
		BlobInfo blobInfo = BlobInfo.newBuilder(blobId)
				.setContentType(contentType)
				.build();
		storage.create(blobInfo, audioBytes);
		return blobId;
	}

	private static String normalizeObjectPrefix(String prefix) {
		if (prefix == null || prefix.isBlank()) {
			return "";
		}
		String p = prefix.trim();
		return p.endsWith("/") ? p : p + "/";
	}

	private static String toGsUri(BlobId blobId) {
		return "gs://" + blobId.getBucket() + "/" + blobId.getName();
	}

	static boolean shouldUseBatchRecognize(
			long audioBytes,
			double durationSec,
			long syncMaxBytes,
			double syncMaxSeconds) {
		if (audioBytes > syncMaxBytes) {
			return true;
		}
		if (durationSec < 0) {
			return true;
		}
		return durationSec >= syncMaxSeconds;
	}

	/**
	 * ffmpeg stderr의 Duration으로 재생 시간(초)을 구한다. 실패 시 -1(호출부에서 batch 사용).
	 */
	private double probeAudioDurationSeconds(byte[] audioBytes, String suffix) {
		String ext = suffix.startsWith(".") ? suffix.substring(1) : suffix;
		Path in = null;
		try {
			in = Files.createTempFile("hanahearing-stt-probe-", "." + ext);
			Files.write(in, audioBytes);
			String ffmpegPath = resolveFfmpegExecutable();
			ProcessBuilder pb = new ProcessBuilder(
					ffmpegPath,
					"-hide_banner",
					"-i",
					in.toAbsolutePath().toString());
			pb.redirectErrorStream(true);
			Process p = pb.start();
			String output;
			boolean finished;
			try {
				finished = p.waitFor(30, TimeUnit.SECONDS);
				output = new String(p.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
			} catch (InterruptedException e) {
				Thread.currentThread().interrupt();
				p.destroyForcibly();
				return -1;
			}
			if (!finished) {
				p.destroyForcibly();
				log.warn("[consultation-stt] duration probe timed out");
				return -1;
			}
			double duration = parseFfmpegDuration(output);
			if (duration < 0) {
				log.warn("[consultation-stt] duration not found in ffmpeg output");
			}
			return duration;
		} catch (Exception e) {
			log.warn("[consultation-stt] duration probe failed", e);
			return -1;
		} finally {
			if (in != null) {
				try {
					Files.deleteIfExists(in);
				} catch (IOException ex) {
					log.warn("[consultation-stt] probe temp delete failed: {}", ex.getMessage());
				}
			}
		}
	}

	private static double parseFfmpegDuration(String ffmpegOutput) {
		Matcher matcher = FFMPEG_DURATION_PATTERN.matcher(ffmpegOutput);
		if (!matcher.find()) {
			return -1;
		}
		int hours = Integer.parseInt(matcher.group(1));
		int minutes = Integer.parseInt(matcher.group(2));
		double seconds = Double.parseDouble(matcher.group(3));
		return hours * 3600L + minutes * 60L + seconds;
	}

	private String transcribeWithBatchRecognize(
			SpeechClient speechClient,
			String recognizer,
			RecognitionConfig config,
			String gsUri) {
		BatchRecognizeRequest batchReq = BatchRecognizeRequest.newBuilder()
				.setRecognizer(recognizer)
				.setConfig(config)
				.addFiles(BatchRecognizeFileMetadata.newBuilder().setUri(gsUri).build())
				.setRecognitionOutputConfig(
						RecognitionOutputConfig.newBuilder()
								.setInlineResponseConfig(InlineOutputConfig.newBuilder().build())
								.build())
				.build();
		int timeoutMin = Math.max(1, consultationSttBatchTimeoutMinutes);
		try {
			OperationFuture<BatchRecognizeResponse, OperationMetadata> future =
					speechClient.batchRecognizeAsync(batchReq);
			BatchRecognizeResponse batchResp = future.get(timeoutMin, TimeUnit.MINUTES);
			return extractInlineBatchTranscript(batchResp, gsUri);
		} catch (InterruptedException e) {
			Thread.currentThread().interrupt();
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" Batch STT 작업이 중단되었습니다.");
		} catch (TimeoutException e) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" Batch STT 처리 시간이 초과되었습니다(" + timeoutMin
							+ "분). consultation.stt.batch-timeout-minutes 를 늘리거나 짧은 파일로 시도하세요.");
		} catch (ExecutionException e) {
			Throwable c = e.getCause();
			if (c instanceof ApiException apiEx) {
				String status = apiEx.getStatusCode() != null
						? String.valueOf(apiEx.getStatusCode().getCode())
						: "UNKNOWN";
				throw new CommonException(ExceptionCode.INVALID_REQUEST,
						" Google Batch STT 실패(" + status + "): "
								+ (apiEx.getMessage() != null ? apiEx.getMessage() : ""));
			}
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" Batch STT 실행 실패: "
							+ (e.getMessage() != null ? e.getMessage() : ""));
		}
	}

	private static String extractInlineBatchTranscript(BatchRecognizeResponse resp, String gsUri) {
		BatchRecognizeFileResult fr = resp.getResultsMap().get(gsUri);
		if (fr == null && resp.getResultsCount() > 0) {
			fr = resp.getResultsMap().values().iterator().next();
		}
		if (fr == null) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" Batch STT 응답에 결과가 없습니다.");
		}
		if (fr.hasError() && fr.getError().getCode() != 0) {
			String msg = fr.getError().getMessage();
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" Batch STT 파일 처리 오류: " + (msg != null ? msg : "code=" + fr.getError().getCode()));
		}
		if (!fr.hasInlineResult()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" Batch STT 인라인 결과가 없습니다. recognition_output_config 를 확인하세요.");
		}
		return joinSpeechResults(fr.getInlineResult().getTranscript().getResultsList());
	}

	private static String joinSpeechResults(List<SpeechRecognitionResult> results) {
		return results.stream()
				.filter(r -> r.getAlternativesCount() > 0)
				.map(r -> r.getAlternatives(0).getTranscript())
				.filter(t -> t != null && !t.isBlank())
				.reduce("", (a, b) -> a.isBlank() ? b : a + " " + b)
				.trim();
	}

	private GoogleCredentials loadCredentials() throws IOException {
		if (googleCredentialsFile != null && googleCredentialsFile.exists()) {
			try (InputStream in = googleCredentialsFile.getInputStream()) {
				return ServiceAccountCredentials.fromStream(in)
						.createScoped("https://www.googleapis.com/auth/cloud-platform");
			}
		}
		return GoogleCredentials.getApplicationDefault()
				.createScoped("https://www.googleapis.com/auth/cloud-platform");
	}

	private SpeechClient createSpeechClient(GoogleCredentials credentials, String sttLocation) throws Exception {
		SpeechSettings.Builder b = SpeechSettings.newBuilder()
				.setCredentialsProvider(FixedCredentialsProvider.create(credentials));

		String effectiveLocation = sttLocation == null ? "global" : sttLocation.trim();
		if (!effectiveLocation.isBlank() && !"global".equalsIgnoreCase(effectiveLocation)) {
			b.setEndpoint(effectiveLocation + "-speech.googleapis.com:443");
		}

		int recognizeMin = Math.max(1, consultationSttGrpcRecognizeTotalTimeoutMinutes);
		Duration recognizeTotal = Duration.ofMinutes(recognizeMin);
		b.recognizeSettings()
				.setRetrySettings(
						b.recognizeSettings().getRetrySettings().toBuilder()
								.setTotalTimeoutDuration(recognizeTotal)
								.setInitialRpcTimeoutDuration(recognizeTotal)
								.setMaxRpcTimeoutDuration(recognizeTotal)
								.build());

		int submitMin = Math.max(1, consultationSttGrpcBatchSubmitTotalTimeoutMinutes);
		Duration submitTotal = Duration.ofMinutes(submitMin);
		b.batchRecognizeSettings()
				.setRetrySettings(
						b.batchRecognizeSettings().getRetrySettings().toBuilder()
								.setTotalTimeoutDuration(submitTotal)
								.setInitialRpcTimeoutDuration(submitTotal)
								.setMaxRpcTimeoutDuration(submitTotal)
								.build());

		int pollMin = Math.max(1, consultationSttBatchTimeoutMinutes);
		long initialPollMs = Math.max(100L, (long) consultationSttBatchPollInitialDelayMillis);
		double pollMult = consultationSttBatchPollMultiplier > 1.0 ? consultationSttBatchPollMultiplier : 1.25;
		int pollMaxSec = Math.max(5, consultationSttBatchPollMaxDelaySeconds);
		RetrySettings pollRetry = RetrySettings.newBuilder()
				.setInitialRetryDelayDuration(Duration.ofMillis(initialPollMs))
				.setRetryDelayMultiplier(pollMult)
				.setMaxRetryDelayDuration(Duration.ofSeconds(pollMaxSec))
				.setTotalTimeoutDuration(Duration.ofMinutes(pollMin))
				.build();
		b.batchRecognizeOperationSettings()
				.setPollingAlgorithm(OperationTimedPollAlgorithm.create(pollRetry));

		SpeechSettings settings = b.build();
		log.info(
				"[consultation-stt] gax timeouts: location={}, recognize={}m batchSubmit={}m batchPoll={}m | batchPoll: initial={}ms mult={} maxDelay={}s",
				effectiveLocation, recognizeMin, submitMin, pollMin, initialPollMs, pollMult, pollMaxSec);
		return SpeechClient.create(settings);
	}

	private String resolveRefineLocation() {
		if (consultationSttRefineLocation == null || consultationSttRefineLocation.isBlank()) {
			return "asia-southeast1";
		}
		return consultationSttRefineLocation.trim();
	}

	private String buildRecognizerResource(String sttLocation, String effectiveRecognizerId) {
		String id = (effectiveRecognizerId == null || effectiveRecognizerId.isBlank()
				|| "_".equals(effectiveRecognizerId.trim()))
				? "_"
				: effectiveRecognizerId.trim();
		return "projects/" + projectId + "/locations/" + sttLocation + "/recognizers/" + id;
	}

	private static byte[] readUploadBytes(MultipartFile file) {
		try (InputStream in = file.getInputStream()) {
			byte[] bytes = in.readAllBytes();
			if (bytes.length == 0) {
				throw new CommonException(ExceptionCode.INVALID_REQUEST,
						" 음성 파일 내용이 비어 있습니다. 업로드가 끊겼거나 multipart 파싱 오류일 수 있습니다.");
			}
			if (file.getSize() > 0 && bytes.length != file.getSize()) {
				log.warn("[consultation-stt] size mismatch. reportedSize={}, readBytes={}",
						file.getSize(), bytes.length);
			}
			return bytes;
		} catch (IOException e) {
			log.error("[consultation-stt] failed to read upload", e);
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" 음성 파일을 읽는 중 오류가 발생했습니다.");
		}
	}

	private static String extensionOf(String filename) {
		if (filename == null || !filename.contains(".")) {
			return null;
		}
		int dot = filename.lastIndexOf('.');
		if (dot < 0 || dot == filename.length() - 1) {
			return null;
		}
		return filename.substring(dot + 1).toLowerCase(Locale.ROOT);
	}

	/** Windows는 {@code exe/ffmpeg.exe}, 그 외(Linux 서버 등)는 {@code exe/ffmpeg} 정적 바이너리를 둔다. */
	private static Resource bundledFfmpegClasspathResource() {
		String os = System.getProperty("os.name", "").toLowerCase(Locale.ROOT);
		if (os.contains("win")) {
			return new ClassPathResource("exe/ffmpeg.exe");
		}
		return new ClassPathResource("exe/ffmpeg");
	}

	private static boolean isWindowsOs() {
		return System.getProperty("os.name", "").toLowerCase(Locale.ROOT).contains("win");
	}

	private static String defaultLinuxFfmpegPath() {
		return "/data/hanahearing-stt/ffmpeg";
	}

	private static boolean isClasspathLocation(String value) {
		return value != null && value.toLowerCase(Locale.ROOT).startsWith("classpath:");
	}

	private static String classpathPathOf(String value) {
		String raw = value.substring("classpath:".length()).trim();
		return raw.startsWith("/") ? raw.substring(1) : raw;
	}

	private String extractClasspathFfmpegToTemp(Resource resource, boolean windows) throws IOException {
		Path temp = windows
				? Files.createTempFile("hanahearing-bundled-ffmpeg-", ".exe")
				: Files.createTempFile("hanahearing-bundled-ffmpeg-", "");
		try (InputStream in = resource.getInputStream()) {
			Files.copy(in, temp, StandardCopyOption.REPLACE_EXISTING);
		}
		if (!temp.toFile().setExecutable(true)) {
			log.warn("[consultation-stt] setExecutable failed for bundled ffmpeg: {}", temp);
		}
		temp.toFile().deleteOnExit();
		return temp.toAbsolutePath().toString();
	}

	/**
	 * 설정 경로 → (Linux) 고정 배포 경로 → classpath 내장본 임시 복사 → PATH의 {@code ffmpeg}.
	 */
	private String resolveFfmpegExecutable() {
		if (StringUtils.hasText(consultationSttFfmpegCommand)) {
			String configured = consultationSttFfmpegCommand.trim();
			if (!isClasspathLocation(configured)) {
				return configured;
			}
			String classpathPath = classpathPathOf(configured);
			Resource configuredClasspath = new ClassPathResource(classpathPath);
			if (!configuredClasspath.exists()) {
				throw new CommonException(ExceptionCode.INVALID_REQUEST,
						" consultation.stt.ffmpeg-command 에 지정한 classpath 리소스를 찾을 수 없습니다: " + configured);
			}
			if (extractedConfiguredClasspathFfmpegPath != null) {
				return extractedConfiguredClasspathFfmpegPath;
			}
			synchronized (this) {
				if (extractedConfiguredClasspathFfmpegPath != null) {
					return extractedConfiguredClasspathFfmpegPath;
				}
				try {
					extractedConfiguredClasspathFfmpegPath = extractClasspathFfmpegToTemp(configuredClasspath, isWindowsOs());
					log.info("[consultation-stt] using configured classpath ffmpeg: {}", extractedConfiguredClasspathFfmpegPath);
					return extractedConfiguredClasspathFfmpegPath;
				} catch (IOException e) {
					log.error("[consultation-stt] failed to extract configured classpath ffmpeg: {}", configured, e);
					throw new CommonException(ExceptionCode.INVALID_REQUEST,
							" consultation.stt.ffmpeg-command 의 classpath ffmpeg 를 임시 폴더에 풀지 못했습니다: " + configured);
				}
			}
		}
		if (!isWindowsOs()) {
			Path linuxDefault = Path.of(defaultLinuxFfmpegPath());
			if (Files.exists(linuxDefault)) {
				log.info("[consultation-stt] using linux default ffmpeg path: {}", linuxDefault);
				return linuxDefault.toString();
			}
		}
		Resource bundled = bundledFfmpegClasspathResource();
		if (bundled.exists()) {
			if (extractedBundledFfmpegPath != null) {
				return extractedBundledFfmpegPath;
			}
			synchronized (this) {
				if (extractedBundledFfmpegPath != null) {
					return extractedBundledFfmpegPath;
				}
				try {
					extractedBundledFfmpegPath = extractClasspathFfmpegToTemp(bundled, isWindowsOs());
					log.info("[consultation-stt] using bundled ffmpeg from classpath: {}", extractedBundledFfmpegPath);
					return extractedBundledFfmpegPath;
				} catch (IOException e) {
					log.error("[consultation-stt] failed to extract bundled ffmpeg", e);
					throw new CommonException(ExceptionCode.INVALID_REQUEST,
							" 내장 ffmpeg 를 임시 폴더에 풀지 못했습니다. consultation.stt.ffmpeg-command 에 ffmpeg 경로를 지정하세요.");
				}
			}
		}
		return "ffmpeg";
	}

	/**
	 * ffmpeg로 FLAC(16kHz mono)로 변환한다. Google STT는 FLAC을 지원하며, WAV 대비 용량이 작다.
	 */
	private byte[] transcodeToFlac(byte[] inputBytes, String sourceExt) {
		String ffmpegPath = resolveFfmpegExecutable();
		String extForTemp = sourceExt.toLowerCase(Locale.ROOT);
		Path in = null;
		Path out = null;
		try {
			in = Files.createTempFile("hanahearing-stt-in-", "." + extForTemp);
			out = Files.createTempFile("hanahearing-stt-out-", ".flac");
			Files.write(in, inputBytes);
			int timeoutSec = Math.max(30, consultationSttFfmpegTimeoutSeconds);
			ProcessBuilder pb = new ProcessBuilder(
					ffmpegPath,
					"-hide_banner",
					"-loglevel",
					"error",
					"-y",
					"-i",
					in.toAbsolutePath().toString(),
					"-vn",
					"-c:a",
					"flac",
					"-ar",
					"16000",
					"-ac",
					"1",
					out.toAbsolutePath().toString());
			pb.redirectErrorStream(true);
			Process p = pb.start();
			String ffmpegLog;
			boolean finished;
			try {
				finished = p.waitFor(timeoutSec, TimeUnit.SECONDS);
				ffmpegLog = new String(p.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
			} catch (InterruptedException e) {
				Thread.currentThread().interrupt();
				p.destroyForcibly();
				throw new CommonException(ExceptionCode.INVALID_REQUEST, " 음성 변환 작업이 중단되었습니다.");
			}
			if (!finished) {
				p.destroyForcibly();
				throw new CommonException(ExceptionCode.INVALID_REQUEST,
						" ffmpeg 변환이 " + timeoutSec
								+ "초 안에 끝나지 않았습니다. consultation.stt.ffmpeg-timeout-seconds 를 늘리거나 파일을 줄여 주세요.");
			}
			if (p.exitValue() != 0) {
				log.error("[consultation-stt] ffmpeg exit={} log={}", p.exitValue(), ffmpegLog);
				throw new CommonException(ExceptionCode.INVALID_REQUEST,
						" 음성을 FLAC으로 변환하지 못했습니다. ffmpeg 설치·경로를 확인하거나 지원되는 파일인지 확인해 주세요."
								+ (ffmpegLog.isBlank() ? "" : " (" + ffmpegLog.trim() + ")"));
			}
			byte[] flac = Files.readAllBytes(out);
			if (flac.length == 0) {
				throw new CommonException(ExceptionCode.INVALID_REQUEST, " 변환된 FLAC이 비어 있습니다.");
			}
			return flac;
		} catch (CommonException e) {
			throw e;
		} catch (Exception e) {
			log.error("[consultation-stt] ffmpeg transcode failed", e);
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" 음성 변환 중 오류: " + (e.getMessage() != null ? e.getMessage() : "unknown"));
		} finally {
			try {
				if (in != null) {
					Files.deleteIfExists(in);
				}
				if (out != null) {
					Files.deleteIfExists(out);
				}
			} catch (IOException ex) {
				log.warn("[consultation-stt] temp file delete failed: {}", ex.getMessage());
			}
		}
	}
}
