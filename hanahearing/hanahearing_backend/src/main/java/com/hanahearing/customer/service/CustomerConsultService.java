package com.hanahearing.customer.service;


import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.customer.dto.consult.AiRecommendationRes;
import com.hanahearing.customer.dto.consult.ConsultRecommendationRes;
import com.hanahearing.customer.dto.consult.CustomerConsultReq;
import com.hanahearing.customer.dto.consult.SearchConsultReq;
import com.hanahearing.customer.dto.consult.SearchConsultRes;
import com.hanahearing.customer.mapper.CustomerConsultMapper;
import com.hanahearing.domain.CustomerConsult;
import com.hanahearing.domain.CustomerConsultRecommendation;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.List;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


@Service
@RequiredArgsConstructor
public class CustomerConsultService {

	private final CustomerConsultMapper customerConsultMapper;

	@Value("${ai.base-url}")
	private String aiBaseUrl;

	@Value("${ai.http.connect-timeout-ms:3000}")
	private int connectTimeoutMs;

	@Value("${ai.http.read-timeout-ms:120000}")
	private int readTimeoutMs;

	public SearchConsultRes getCustomerConsultList(SearchConsultReq req) {

		List<CustomerConsult> list = customerConsultMapper.getCustomerConsultList(req);

		for (CustomerConsult consult : list) {
			List<CustomerConsultRecommendation> details =
					customerConsultMapper.findRecommendationsByConsultId(consult.getCustomerConsultId());
			consult.setDetailList(details);
		}


		int totalCount = customerConsultMapper.getCustomerConsultListCount(req);

		SearchConsultRes result = new SearchConsultRes();

		result.setList(list);
		result.setTotalCount(totalCount);

		return result;
	}

	public CustomerConsult getCustomerConsultDetail(Long consultId) {


		CustomerConsult consult = customerConsultMapper.getCustomerConsultDetail(consultId);

		List<CustomerConsultRecommendation> details =
				customerConsultMapper.findRecommendationsByConsultId(consultId);

		consult.setDetailList(details);

		return consult;

	}




// AI 상담 등록 (db 저장까지)
	@Transactional
	public CustomerConsult analyzeConsult(CustomerConsultReq req) {

		// 필수값 체크
		if (req.getMainComplaint() == null || req.getMainComplaint().isBlank()) {
			throw new CommonException(ExceptionCode.REQUIRED_MAIN_COMPLAINT);
		}
		if (req.getCustomerAge() == null || req.getCustomerAge().isBlank()) {
			throw new CommonException(ExceptionCode.REQUIRED_CUSTOMER_AGE);
		}
		if (req.getCustomerGender() == null || req.getCustomerGender().isBlank()) {
			throw new CommonException(ExceptionCode.REQUIRED_CUSTOMER_GENDER);
		}


		// 외부 API 호출 → JSON 수신
		String json = requestConsultSummary(req);

		// 파싱
		ObjectMapper mapper = new ObjectMapper();
		AiRecommendationRes aiRes;
		try {
			aiRes = mapper.readValue(json, AiRecommendationRes.class);
		} catch (Exception e) {
			throw new RuntimeException("AI 추천 응답 파싱 오류", e);
		}

		//  헤더 저장
		CustomerConsult header = new CustomerConsult();
		header.setCustomerId(req.getCustomerId());
		header.setExamDate(req.getExamDate());
		header.setCustomerAge(req.getCustomerAge());
		header.setCustomerGender(req.getCustomerGender());
		header.setMainComplaint(req.getMainComplaint());
		header.setOccupationEnvironment(req.getOccupationEnvironment());
		header.setPreviousExperience(req.getPreviousExperience());
		header.setSpecialNotes(req.getSpecialNotes());
		header.setHearingFindings(req.getHearingFindings());
		header.setResultCount(aiRes.getResults() == null ? 0 : aiRes.getResults().size());

		customerConsultMapper.insertCustomerConsult(header);

		Long consultId = header.getCustomerConsultId();

		// 항목 저장 (원본 순서 유지)
		if (aiRes.getResults() != null && !aiRes.getResults().isEmpty()) {
			List<CustomerConsultRecommendation> toSave = new java.util.ArrayList<>();
			for (int i = 0; i < aiRes.getResults().size(); i++) {
				var r = aiRes.getResults().get(i);
				CustomerConsultRecommendation d = new CustomerConsultRecommendation();
				d.setCustomerConsultId(consultId);
				d.setSortOrder(i + 1);
				d.setBrandModel(r.getProduct());
				d.setAiExplanation(r.getAiExplanation());
				d.setRecommendationText(r.getRecommendationText());
				d.setCertainty(r.getCertainty());
				d.setDistance(r.getDistance());
				toSave.add(d);
			}
			customerConsultMapper.insertConsultRecommendations(toSave);
		}


//		if (aiRes.getResults() == null || aiRes.getResults().isEmpty()) {
//			return List.of();
//		}

		// 정렬도 필요 없고, limit도 필요 없음 → 원본 결과 그대로 변환
//		return aiRes.getResults().stream()
//				.map(r -> {
//					ConsultRecommendationRes res = new ConsultRecommendationRes();
//					res.setBrandModel(r.getBrandModel());
//					res.setAiExplanation(r.getAiExplanation());
//					res.setRecommendationText(r.getRecommendationText());
//					res.setCertainty(r.getCertainty());
//					res.setDistance(r.getDistance());
//					return res;
//				})
//				.collect(Collectors.toList());

		return  getCustomerConsultDetail(consultId);
	}



	private String requestConsultSummary(CustomerConsultReq req) {
		String query = String.format(
				"customer_age=%s&customer_gender=%s&main_complaint=%s&occupation_environment=%s&previous_experience=%s&special_notes=%s&hearing_findings=%s",
				enc(req.getCustomerAge()),
				enc(req.getCustomerGender()),
				enc(req.getMainComplaint()),
				enc(nz(req.getOccupationEnvironment())),
				enc(nz(req.getPreviousExperience())),
				enc(nz(req.getSpecialNotes())),
				enc(nz(req.getHearingFindings()))
		);

		String url = aiBaseUrl + "/ask_recommendation?" + query;

		HttpClient client = HttpClient.newBuilder()
				.connectTimeout(Duration.ofMillis(connectTimeoutMs))
				.build();

		HttpRequest postReq = HttpRequest.newBuilder()
				.uri(URI.create(url))
				.timeout(Duration.ofMillis(readTimeoutMs)) // ← 응답 대기 시간
				.header("Accept", "application/json; charset=UTF-8")
				.POST(HttpRequest.BodyPublishers.noBody())
				.build();

		try {
			HttpResponse<String> res = client.send(postReq, HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
			int sc = res.statusCode();
			if (sc >= 200 && sc < 300) {
				return res.body();
			}
			// 405(Method Not Allowed), 404(Not Found) 등은 GET로 폴백
			if (sc == 405 || sc == 404) {
				return tryGetFallback(client, url, sc, res.body());
			}
			throw new RuntimeException("AI분석 API 응답 오류(POST): " + sc + " / body=" + left(res.body(), 500) + " / url=" + url);
		} catch (java.net.ConnectException ce) {
			throw new RuntimeException("AI분석 API 연결 실패(POST): url=" + url +
					" / 힌트: ① 파이썬 9897 리슨중? ② 스프링이 도커면 host.docker.internal 사용 ③ 엔드포인트 경로 확인", ce);
		} catch (IOException | InterruptedException e) {
			throw new RuntimeException("AI분석 API 호출 오류(POST): url=" + url, e);
		}
	}

	private String tryGetFallback(HttpClient client, String url, int prevStatus, String prevBody)
			throws IOException, InterruptedException {
		HttpRequest getReq = HttpRequest.newBuilder()
				.uri(URI.create(url))
				.timeout(Duration.ofSeconds(20))
				.header("Accept", "application/json; charset=UTF-8")
				.GET()
				.build();
		HttpResponse<String> res = client.send(getReq, HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
		int sc = res.statusCode();
		if (sc >= 200 && sc < 300) {
			return res.body();
		}
		throw new RuntimeException("AI분석 API 응답 오류(GET 폴백도 실패): prev=" + prevStatus +
				", now=" + sc + " / prevBody=" + left(prevBody, 300) + " / body=" + left(res.body(), 500) + " / url=" + url);
	}

	private static Double nullSafe(Double v) { return v == null ? -1.0 : v; }

	private static String enc(String s) {
		return URLEncoder.encode(s == null ? "" : s, StandardCharsets.UTF_8);
	}
	private static String nz(String s) { return s == null ? "" : s; }
	private static String left(String s, int n) {
		if (s == null) return null;
		return s.length() <= n ? s : s.substring(0, n) + "...";
	}

}
