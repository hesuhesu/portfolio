package com.hanahearing.customer.servicejourney;

import com.hanahearing.testsupport.IntegrationTestAuthSupport;
import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Duration;
import java.util.UUID;

/**
 * 서비스여정 지연 재현용 엔드포인트 성능 프로브.
 */
public class ServiceJourneyEndpointPerfProbe {

	private static final String BASE_URL =
			"http://localhost:9137/hanahearing/api/customer/52721/service-journey";
	private static final Path DUMMY_FILE_PATH =
			Path.of("target", "perf-probe-bytes.txt");
	private static final int REPEAT_COUNT = 3;

	/**
	 * 첨부 업로드 + 체크리스트 PATCH를 반복 호출하고 소요시간을 출력.
	 */
	public static void main(String[] args) throws Exception {
		String token = System.getenv("HH_TEST_JWT_TOKEN");
		if (token == null || token.isBlank()) {
			token =
					IntegrationTestAuthSupport.getTestuserStoreAccessTokenHttp(
							URI.create("http://localhost:9137/hanahearing/api/auth/login"));
		}

		prepareDummyFile();
		HttpClient client =
				HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build();

		System.out.println("=== Java Perf Probe: attachments x" + REPEAT_COUNT + " ===");
		for (int i = 1; i <= REPEAT_COUNT; i++) {
			long startedAt = System.nanoTime();
			HttpResponse<String> response = sendAttachment(client, token);
			long elapsedMs = (System.nanoTime() - startedAt) / 1_000_000;
			System.out.println(
					"[attachment] run="
							+ i
							+ " status="
							+ response.statusCode()
							+ " elapsedMs="
							+ elapsedMs);
		}

		System.out.println("=== Java Perf Probe: checklist x" + REPEAT_COUNT + " ===");
		for (int i = 1; i <= REPEAT_COUNT; i++) {
			long startedAt = System.nanoTime();
			HttpResponse<String> response = sendChecklist(client, token);
			long elapsedMs = (System.nanoTime() - startedAt) / 1_000_000;
			System.out.println(
					"[checklist] run="
							+ i
							+ " status="
							+ response.statusCode()
							+ " elapsedMs="
							+ elapsedMs);
		}
	}

	// 파일업로드 재현을 위해 고정 크기 더미 바이트 파일을 생성한다.
	private static void prepareDummyFile() throws IOException {
		byte[] bytes = new byte[256];
		for (int i = 0; i < bytes.length; i++) {
			bytes[i] = (byte) i;
		}
		Files.createDirectories(DUMMY_FILE_PATH.getParent());
		Files.write(DUMMY_FILE_PATH, bytes);
	}

	// step11/templateItemId=197 첨부 업로드를 그대로 호출한다.
	private static HttpResponse<String> sendAttachment(HttpClient client, String token)
			throws IOException, InterruptedException {
		String boundary = "----HanaPerfBoundary" + UUID.randomUUID();
		byte[] fileBytes = Files.readAllBytes(DUMMY_FILE_PATH);
		byte[] body = buildMultipartBody(boundary, fileBytes, "perf-probe-bytes.txt");

		HttpRequest request =
				HttpRequest.newBuilder()
						.uri(
								URI.create(
										BASE_URL
												+ "/steps/11/attachments?templateItemId=197"))
						.timeout(Duration.ofSeconds(30))
						.header("Authorization", "Bearer " + token)
						.header("Content-Type", "multipart/form-data; boundary=" + boundary)
						.POST(HttpRequest.BodyPublishers.ofByteArray(body))
						.build();
		return client.send(request, HttpResponse.BodyHandlers.ofString());
	}

	// step11 checklist PATCH(payload journeyStepItemId=866)를 그대로 호출한다.
	private static HttpResponse<String> sendChecklist(HttpClient client, String token)
			throws IOException, InterruptedException {
		String json = "{\"items\":[{\"journeyStepItemId\":866,\"checked\":true}]}";
		HttpRequest request =
				HttpRequest.newBuilder()
						.uri(URI.create(BASE_URL + "/steps/11/checklist"))
						.timeout(Duration.ofSeconds(30))
						.header("Authorization", "Bearer " + token)
						.header("Content-Type", "application/json")
						.method("PATCH", HttpRequest.BodyPublishers.ofString(json))
						.build();
		return client.send(request, HttpResponse.BodyHandlers.ofString());
	}

	private static byte[] buildMultipartBody(
			String boundary, byte[] fileBytes, String filename) {
		String partHeader =
				"--"
						+ boundary
						+ "\r\n"
						+ "Content-Disposition: form-data; name=\"file\"; filename=\""
						+ filename
						+ "\"\r\n"
						+ "Content-Type: text/plain\r\n\r\n";
		String closing = "\r\n--" + boundary + "--\r\n";

		byte[] headerBytes = partHeader.getBytes(StandardCharsets.UTF_8);
		byte[] closingBytes = closing.getBytes(StandardCharsets.UTF_8);
		byte[] result = new byte[headerBytes.length + fileBytes.length + closingBytes.length];

		System.arraycopy(headerBytes, 0, result, 0, headerBytes.length);
		System.arraycopy(fileBytes, 0, result, headerBytes.length, fileBytes.length);
		System.arraycopy(
				closingBytes,
				0,
				result,
				headerBytes.length + fileBytes.length,
				closingBytes.length);
		return result;
	}
}
