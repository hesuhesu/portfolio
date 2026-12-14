package com.hanahearing.product.bulkupdate.controller;

import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.Codes;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.ResponseFields;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.fieldItem;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.hqPriceField;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.targetItem;
import static com.hanahearing.product.bulkupdate.ProductBulkUpdateApiTestHelper.validBaseRequest;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.authentication.security.TokenProvider;
import com.hanahearing.common.valid.AuthValidator;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.product.bulkupdate.dto.request.ProductBulkUpdateCreateReq;
import com.hanahearing.product.bulkupdate.service.ProductBulkUpdateService;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

/** 상품 일괄적용 컨트롤러 — 유효성 검사·에러 JSON 응답 */
@WebMvcTest(ProductBulkUpdateController.class)
@AutoConfigureMockMvc(addFilters = false)
@DisplayName("ProductBulkUpdateController 단위 테스트")
class ProductBulkUpdateControllerUnitTest {

	private static final String API_BASE = "/api/product/bulk-update";

	@Autowired
	private MockMvc mockMvc;

	@Autowired
	private ObjectMapper objectMapper;

	@MockBean
	private TokenProvider tokenProvider;

	@MockBean
	private AuthValidator authValidator;

	@MockBean
	private ProductBulkUpdateService productBulkUpdateService;

	@BeforeEach
	void setUp() {
		when(authValidator.validateIsAdmin(any())).thenReturn(true);
	}

	@Test
	@DisplayName("등록 성공 — code 0000, result에 작업 ID")
	void createProductBulkUpdate_success() throws Exception {
		ProductBulkUpdateCreateReq req = validBaseRequest();
		when(productBulkUpdateService.createProductBulkUpdate(any(), any())).thenReturn(1L);

		mockMvc.perform(post(API_BASE)
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath(ResponseFields.CODE).value(Codes.SUCCESS))
				.andExpect(jsonPath(ResponseFields.MESSAGE).value("등록되었습니다."))
				.andExpect(jsonPath(ResponseFields.RESULT).value(1));
	}

	@Test
	@DisplayName("등록 실패 — executionMode 잘못된 값")
	void createProductBulkUpdate_invalidExecutionMode() throws Exception {
		ProductBulkUpdateCreateReq req = validBaseRequest();
		req.setExecutionMode("INVALID");

		mockMvc.perform(post(API_BASE)
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(validationError());

		verify(productBulkUpdateService, never()).createProductBulkUpdate(any(), any());
	}

	@Test
	@DisplayName("등록 실패 — SCHEDULED인데 scheduledAt 누락")
	void createProductBulkUpdate_scheduledWithoutScheduledAt() throws Exception {
		ProductBulkUpdateCreateReq req = validBaseRequest();
		req.setExecutionMode("SCHEDULED");
		req.setScheduledAt(null);

		mockMvc.perform(post(API_BASE)
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(validationError());

		verify(productBulkUpdateService, never()).createProductBulkUpdate(any(), any());
	}

	@Test
	@DisplayName("등록 실패 — fields 빈 배열")
	void createProductBulkUpdate_emptyFields() throws Exception {
		ProductBulkUpdateCreateReq req = validBaseRequest();
		req.getTargets().getFirst().setFields(List.of());

		mockMvc.perform(post(API_BASE)
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(validationError())
				.andExpect(jsonPath("$.message").value("변경할 필드를 추가해주세요."));

		verify(productBulkUpdateService, never()).createProductBulkUpdate(any(), any());
	}

	@Test
	@DisplayName("등록 실패 — targets 빈 배열")
	void createProductBulkUpdate_emptyTargets() throws Exception {
		ProductBulkUpdateCreateReq req = validBaseRequest();
		req.setTargets(List.of());

		mockMvc.perform(post(API_BASE)
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(validationError())
				.andExpect(jsonPath("$.message").value("적용 대상 상품을 추가해주세요."));

		verify(productBulkUpdateService, never()).createProductBulkUpdate(any(), any());
	}

	@Test
	@DisplayName("등록 실패 — 허용되지 않은 fieldKey")
	void createProductBulkUpdate_unknownFieldKey() throws Exception {
		ProductBulkUpdateCreateReq req = validBaseRequest();
		req.getTargets().getFirst().setFields(List.of(fieldItem("unknown_col", "1", "BIGINT")));

		mockMvc.perform(post(API_BASE)
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(validationError());

		verify(productBulkUpdateService, never()).createProductBulkUpdate(any(), any());
	}

	@Test
	@DisplayName("등록 실패 — valueType 불일치")
	void createProductBulkUpdate_wrongValueType() throws Exception {
		ProductBulkUpdateCreateReq req = validBaseRequest();
		req.getTargets().getFirst().setFields(List.of(fieldItem("hq_price", "100000", "BOOLEAN")));

		mockMvc.perform(post(API_BASE)
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(validationError());

		verify(productBulkUpdateService, never()).createProductBulkUpdate(any(), any());
	}

	@Test
	@DisplayName("등록 실패 — BIGINT 값 형식 오류")
	void createProductBulkUpdate_invalidBigintValue() throws Exception {
		ProductBulkUpdateCreateReq req = validBaseRequest();
		req.getTargets().getFirst().setFields(List.of(hqPriceField("abc")));

		mockMvc.perform(post(API_BASE)
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(validationError());

		verify(productBulkUpdateService, never()).createProductBulkUpdate(any(), any());
	}

	@Test
	@DisplayName("등록 실패 — 중복 fieldKey")
	void createProductBulkUpdate_duplicateFieldKeys() throws Exception {
		ProductBulkUpdateCreateReq req = validBaseRequest();
		req.getTargets().getFirst().setFields(List.of(hqPriceField("100000"), hqPriceField("200000")));

		mockMvc.perform(post(API_BASE)
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(validationError());

		verify(productBulkUpdateService, never()).createProductBulkUpdate(any(), any());
	}

	@Test
	@DisplayName("등록 실패 — 프로모션 기간 역전")
	void createProductBulkUpdate_invertedPromotionPeriod() throws Exception {
		ProductBulkUpdateCreateReq req = validBaseRequest();
		req.getTargets().getFirst().setFields(List.of(
				fieldItem("is_promotion", "true", "BOOLEAN"),
				fieldItem("promotion_start_date", "2026-12-31", "DATE"),
				fieldItem("promotion_end_date", "2026-01-01", "DATE")
		));

		mockMvc.perform(post(API_BASE)
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(validationError());

		verify(productBulkUpdateService, never()).createProductBulkUpdate(any(), any());
	}

	@Test
	@DisplayName("상세 조회 실패 — 존재하지 않는 작업 (E000004)")
	void getProductBulkUpdateDetail_notFound() throws Exception {
		when(productBulkUpdateService.getProductBulkUpdateDetail(999L))
				.thenThrow(new CommonException(ExceptionCode.NOT_FOUND_ENTITY));

		mockMvc.perform(get(API_BASE + "/999"))
				.andDo(print())
				.andExpect(status().isBadRequest())
				.andExpect(content().contentType(MediaType.APPLICATION_JSON))
				.andExpect(jsonPath(ResponseFields.CODE).value(Codes.NOT_FOUND))
				.andExpect(jsonPath(ResponseFields.MESSAGE).exists());
	}

	@Test
	@DisplayName("취소 실패 — 미실행 예약 작업이 아님 (E000016)")
	void cancelProductBulkUpdate_invalidCondition() throws Exception {
		doThrow(new CommonException(ExceptionCode.INVALID_CONDITION, "미실행 예약 작업만 수정·취소할 수 있습니다."))
				.when(productBulkUpdateService).cancelProductBulkUpdate(1L);

		mockMvc.perform(delete(API_BASE + "/1"))
				.andDo(print())
				.andExpect(status().isBadRequest())
				.andExpect(content().contentType(MediaType.APPLICATION_JSON))
				.andExpect(jsonPath(ResponseFields.CODE).value(Codes.INVALID_CONDITION))
				.andExpect(jsonPath(ResponseFields.MESSAGE).exists());
	}

	@Test
	@DisplayName("취소 성공 — code 0000")
	void cancelProductBulkUpdate_success() throws Exception {
		doNothing().when(productBulkUpdateService).cancelProductBulkUpdate(1L);

		mockMvc.perform(delete(API_BASE + "/1"))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath(ResponseFields.CODE).value(Codes.SUCCESS))
				.andExpect(jsonPath(ResponseFields.MESSAGE).value("삭제되었습니다."));
	}

	@Test
	@DisplayName("즉시 실행 성공 — 기존 ID 실행")
	void executeProductBulkUpdateNow_success() throws Exception {
		doNothing().when(productBulkUpdateService).executeProductBulkUpdateNow(17L);

		mockMvc.perform(post(API_BASE + "/17/execute"))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath(ResponseFields.CODE).value(Codes.SUCCESS))
				.andExpect(jsonPath(ResponseFields.MESSAGE).value("즉시 적용되었습니다."));

		verify(productBulkUpdateService).executeProductBulkUpdateNow(17L);
	}

	@Test
	@DisplayName("즉시 실행 실패 — 미실행 작업이 아님 (E000016)")
	void executeProductBulkUpdateNow_invalidCondition() throws Exception {
		doThrow(new CommonException(ExceptionCode.INVALID_CONDITION, "미실행 작업만 즉시 적용할 수 있습니다."))
				.when(productBulkUpdateService).executeProductBulkUpdateNow(17L);

		mockMvc.perform(post(API_BASE + "/17/execute"))
				.andDo(print())
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath(ResponseFields.CODE).value(Codes.INVALID_CONDITION));
	}

	private static org.springframework.test.web.servlet.ResultMatcher validationError() {
		return result -> {
			status().isBadRequest().match(result);
			content().contentType(MediaType.APPLICATION_JSON).match(result);
			jsonPath(ResponseFields.CODE).value(Codes.VALIDATION).match(result);
			jsonPath(ResponseFields.MESSAGE).exists().match(result);
		};
	}
}
