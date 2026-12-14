package com.hanahearing.newstatistics.controller;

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
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.authentication.security.TokenProvider;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.newstatistics.dto.model.GetNewStatisticsItem;
import com.hanahearing.newstatistics.dto.model.NewStatisticsItemData;
import com.hanahearing.newstatistics.dto.request.InsertNewStatisticsReq;
import com.hanahearing.newstatistics.dto.request.UpdateNewStatisticsReq;
import com.hanahearing.newstatistics.dto.response.GetNewStatisticsRes;
import com.hanahearing.newstatistics.service.NewStatisticsService;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(NewStatisticsController.class)
@AutoConfigureMockMvc(addFilters = false)
@DisplayName("NewStatisticsController 단위 테스트")
public class NewStatisticsControllerUnitTest {

	@Autowired
	private MockMvc mockMvc;

	@Autowired
	private ObjectMapper objectMapper;

	@MockBean
	private TokenProvider tokenProvider;

	@MockBean
	private NewStatisticsService newStatisticsService;

	// ========== POST /api/newStatistics - 등록 ==========

	@Test
	@DisplayName("등록 성공")
	void insertStat_성공() throws Exception {
		InsertNewStatisticsReq req = InsertNewStatisticsReq.builder()
				.franchiseId(1L)
				.baseAt("2026-04")
				.labor1(100000L)
				.rentExpense(500000L)
				.build();

		doNothing().when(newStatisticsService).insertStat(any());

		mockMvc.perform(post("/api/newStatistics")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"))
				.andExpect(jsonPath("$.message").value("Success"));
	}

	@Test
	@DisplayName("등록 실패 - franchiseId 누락")
	void insertStat_franchiseId누락_400() throws Exception {
		InsertNewStatisticsReq req = InsertNewStatisticsReq.builder()
				.baseAt("2026-04")
				.labor1(100000L)
				.build();

		mockMvc.perform(post("/api/newStatistics")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isBadRequest());

		verify(newStatisticsService, never()).insertStat(any());
	}

	@Test
	@DisplayName("등록 실패 - baseAt 누락")
	void insertStat_baseAt누락_400() throws Exception {
		InsertNewStatisticsReq req = InsertNewStatisticsReq.builder()
				.franchiseId(1L)
				.labor1(100000L)
				.build();

		mockMvc.perform(post("/api/newStatistics")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isBadRequest());

		verify(newStatisticsService, never()).insertStat(any());
	}

	// ========== GET /api/newStatistics - 목록 조회 ==========

	@Test
	@DisplayName("목록 조회 성공")
	void getStat_성공() throws Exception {
		GetNewStatisticsRes res = GetNewStatisticsRes.builder()
				.list(List.of(
						GetNewStatisticsItem.builder()
								.newStatisticsId(1L)
								.baseAt("2026-04")
								.saleAmount(new BigDecimal("3000000"))
								.purchaseAmount(new BigDecimal("1000000"))
								.profitAmount(new BigDecimal("2000000"))
								.build()
				))
				.total(1L)
				.build();

		when(newStatisticsService.getStat(any())).thenReturn(res);

		mockMvc.perform(get("/api/newStatistics")
						.param("franchiseId", "1")
						.param("startAt", "2026-01")
						.param("endAt", "2026-04"))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"))
				.andExpect(jsonPath("$.result.total").value(1))
				.andExpect(jsonPath("$.result.list[0].newStatisticsId")
						.value(1));
	}

	@Test
	@DisplayName("목록 조회 실패 - franchiseId 누락")
	void getStat_franchiseId누락_400() throws Exception {
		mockMvc.perform(get("/api/newStatistics")
						.param("startAt", "2026-01"))
				.andDo(print())
				.andExpect(status().isBadRequest());
	}

	// ========== GET /api/newStatistics/{id} - 상세 조회 ==========

	@Test
	@DisplayName("상세 조회 성공")
	void getStatDetail_성공() throws Exception {
		NewStatisticsItemData detail = NewStatisticsItemData.builder()
				.newStatisticsId(1L)
				.franchiseId(1L)
				.baseAt(LocalDate.of(2026, 4, 1))
				.saleTotal(3000000L)
				.purchaseTotal(1000000L)
				.royaltyTotal(500000L)
				.build();

		when(newStatisticsService.getStatDetail(1L)).thenReturn(detail);

		mockMvc.perform(get("/api/newStatistics/1"))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"))
				.andExpect(jsonPath("$.result.newStatisticsId").value(1))
				.andExpect(jsonPath("$.result.saleTotal").value(3000000));
	}

	@Test
	@DisplayName("상세 조회 실패 - 존재하지 않는 ID")
	void getStatDetail_존재하지않음_400() throws Exception {
		when(newStatisticsService.getStatDetail(999L))
				.thenThrow(new CommonException(
						ExceptionCode.NOT_FOUND_NEW_STATISTICS));

		mockMvc.perform(get("/api/newStatistics/999"))
				.andDo(print())
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E240001"));
	}

	// ========== POST /api/newStatistics/{id} - 수정 ==========

	@Test
	@DisplayName("수정 성공")
	void updateStat_성공() throws Exception {
		UpdateNewStatisticsReq req = UpdateNewStatisticsReq.builder()
				.labor1(150000L)
				.rentExpense(600000L)
				.build();

		doNothing().when(newStatisticsService)
				.updateStat(any(Long.class), any(UpdateNewStatisticsReq.class));

		mockMvc.perform(post("/api/newStatistics/1")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"));
	}

	@Test
	@DisplayName("수정 실패 - 존재하지 않는 ID")
	void updateStat_존재하지않음_400() throws Exception {
		UpdateNewStatisticsReq req = UpdateNewStatisticsReq.builder()
				.labor1(150000L)
				.build();

		doThrow(new CommonException(ExceptionCode.NOT_FOUND_NEW_STATISTICS))
				.when(newStatisticsService).updateStat(
						any(Long.class), any(UpdateNewStatisticsReq.class));

		mockMvc.perform(post("/api/newStatistics/999")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E240001"));
	}

	// ========== DELETE /api/newStatistics/{id} - 삭제 ==========

	@Test
	@DisplayName("삭제 성공")
	void deleteStat_성공() throws Exception {
		doNothing().when(newStatisticsService).deleteStat(any(Long.class));

		mockMvc.perform(delete("/api/newStatistics/1"))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"));
	}

	@Test
	@DisplayName("삭제 실패 - 존재하지 않는 ID")
	void deleteStat_존재하지않음_400() throws Exception {
		doThrow(new CommonException(ExceptionCode.NOT_FOUND_NEW_STATISTICS))
				.when(newStatisticsService).deleteStat(any(Long.class));

		mockMvc.perform(delete("/api/newStatistics/999"))
				.andDo(print())
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E240001"));
	}
}
