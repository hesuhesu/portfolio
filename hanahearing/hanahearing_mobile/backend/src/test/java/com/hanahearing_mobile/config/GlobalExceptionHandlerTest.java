package com.hanahearing_mobile.config;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.hanahearing_mobile.common.exception.GlobalExceptionHandler;
import java.nio.charset.StandardCharsets;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@WebMvcTest(controllers = ExceptionTestController.class)
@Import(GlobalExceptionHandler.class)
@ActiveProfiles("test")
@AutoConfigureMockMvc(addFilters = false)
class GlobalExceptionHandlerTest {

	@Autowired
	private MockMvc mockMvc;

	private final ObjectMapper prettyJson = new ObjectMapper().enable(SerializationFeature.INDENT_OUTPUT);

	/** MockMvc 응답 본문을 터미널에 출력 (실제 API JSON 포맷 확인용) */
	private void printResponseJson(String scenario, MvcResult result) throws Exception {
		String raw = result.getResponse().getContentAsString(StandardCharsets.UTF_8);
		String pretty = prettyJson.writeValueAsString(prettyJson.readTree(raw));
		System.out.println();
		System.out.println("========== [" + scenario + "] HTTP " + result.getResponse().getStatus() + " ==========");
		System.out.println(pretty);
		System.out.println("====================================================");
	}

	@Test
	void successResponse_hasCodeMessageResult() throws Exception {
		MvcResult result = mockMvc.perform(get("/test/exception/success"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"))
				.andExpect(jsonPath("$.message").value("Success"))
				.andExpect(jsonPath("$.result").value("ok"))
				.andReturn();
		printResponseJson("성공 (code/message/result)", result);
	}

	@Test
	void commonException_returnsCodeAndMessageWithoutResult() throws Exception {
		MvcResult result = mockMvc.perform(get("/test/exception/common"))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E000001"))
				.andExpect(jsonPath("$.message").value("잘못된 요청입니다."))
				.andExpect(jsonPath("$.result").doesNotExist())
				.andReturn();
		printResponseJson("CommonException (result 없음)", result);
	}

	@Test
	void commonException_withResult_includesResultField() throws Exception {
		MvcResult result = mockMvc.perform(get("/test/exception/common-with-result"))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E000001"))
				.andExpect(jsonPath("$.result.field").value("value"))
				.andReturn();
		printResponseJson("CommonException + result 필드", result);
	}

	@Test
	void commonException_unauthorized_usesExceptionCodeHttpStatus() throws Exception {
		MvcResult result = mockMvc.perform(get("/test/exception/unauthorized"))
				.andExpect(status().isUnauthorized())
				.andExpect(jsonPath("$.code").value("E000011"))
				.andExpect(jsonPath("$.message").value("OTP가 유효하지 않습니다."))
				.andReturn();
		printResponseJson("CommonException (401 from ExceptionCode)", result);
	}

	@Test
	void validationException_returns0001() throws Exception {
		MvcResult result = mockMvc.perform(post("/test/exception/validation")
						.contentType(MediaType.APPLICATION_JSON)
						.content("{}"))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("0001"))
				.andExpect(jsonPath("$.message").value("name은 필수입니다."))
				.andReturn();
		printResponseJson("Validation 실패 (0001)", result);
	}

	@Test
	void typeMismatch_returns9999WithDetail() throws Exception {
		MvcResult result = mockMvc.perform(get("/test/exception/type-mismatch/abc"))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("9999"))
				.andExpect(jsonPath("$.message").value(
						"요청 경로의 'id'는 Long 타입이어야 합니다. (입력값: abc)"))
				.andReturn();
		printResponseJson("타입 불일치 (9999)", result);
	}

	@Test
	void unexpectedException_returns500And9999() throws Exception {
		MvcResult result = mockMvc.perform(get("/test/exception/unexpected"))
				.andExpect(status().isInternalServerError())
				.andExpect(jsonPath("$.code").value("9999"))
				.andExpect(jsonPath("$.message").value("서버 내부 오류가 발생했습니다."))
				.andReturn();
		printResponseJson("예상치 못한 예외 (500)", result);
	}

	@Test
	void violation_single_messageFromDomain() throws Exception {
		MvcResult result = mockMvc.perform(get("/test/exception/violation-single"))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E000001"))
				.andExpect(jsonPath("$.message")
						.value("'giftId' 값 '999'의 형식이 올바르지 않습니다."))
				.andExpect(jsonPath("$.result.fieldKey").value("giftId"))
				.andExpect(jsonPath("$.result.reason").value("INVALID_FORMAT"))
				.andExpect(jsonPath("$.result.rejectedValue").value("999"))
				.andReturn();
		printResponseJson("FieldViolation 단건 (도메인 message)", result);
	}

	@Test
	void violation_multiple_summaryAndList() throws Exception {
		MvcResult result = mockMvc.perform(get("/test/exception/violation-multiple"))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E000001"))
				.andExpect(jsonPath("$.message").value(
						"'phone' 값 'abc'의 형식이 올바르지 않습니다. 외 1건"))
				.andExpect(jsonPath("$.result.length()").value(2))
				.andExpect(jsonPath("$.result[0].fieldKey").value("phone"))
				.andExpect(jsonPath("$.result[1].reason").value("REQUIRED_EMPTY"))
				.andReturn();
		printResponseJson("ValidationFailure 다건 (요약 + 목록)", result);
	}
}
