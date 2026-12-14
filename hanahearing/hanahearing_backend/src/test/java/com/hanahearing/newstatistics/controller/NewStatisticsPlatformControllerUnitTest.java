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
import com.hanahearing.newstatistics.dto.model.NewStatisticsPlatformItem;
import com.hanahearing.newstatistics.dto.request.InsertNewStatisticsPlatformReq;
import com.hanahearing.newstatistics.dto.request.UpdateNewStatisticsPlatformReq;
import com.hanahearing.newstatistics.dto.response.GetNewStatisticsPlatformRes;
import com.hanahearing.newstatistics.service.NewStatisticsPlatformService;
import java.time.LocalDateTime;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(NewStatisticsPlatformController.class)
@AutoConfigureMockMvc(addFilters = false)
@DisplayName("NewStatisticsPlatformController 단위 테스트")
public class NewStatisticsPlatformControllerUnitTest {

	@Autowired
	private MockMvc mockMvc;

	@Autowired
	private ObjectMapper objectMapper;

	@MockBean
	private TokenProvider tokenProvider;

	@MockBean
	private NewStatisticsPlatformService newStatisticsPlatformService;

	// ========== POST /api/newStatistics/platform - 등록 ==========

	@Test
	@DisplayName("등록 성공")
	void insertPlatform_성공() throws Exception {
		InsertNewStatisticsPlatformReq req =
				InsertNewStatisticsPlatformReq.builder()
						.newStatisticsChannelId(1L)
						.name("구글")
						.build();

		when(newStatisticsPlatformService.insertPlatform(any()))
				.thenReturn(10L);

		mockMvc.perform(post("/api/newStatistics/platform")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"))
				.andExpect(jsonPath("$.result").value(10));
	}

	@Test
	@DisplayName("등록 실패 - channelId 누락")
	void insertPlatform_channelId누락_400() throws Exception {
		InsertNewStatisticsPlatformReq req =
				InsertNewStatisticsPlatformReq.builder()
						.name("구글")
						.build();

		mockMvc.perform(post("/api/newStatistics/platform")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isBadRequest());

		verify(newStatisticsPlatformService, never()).insertPlatform(any());
	}

	@Test
	@DisplayName("등록 실패 - name 누락")
	void insertPlatform_name누락_400() throws Exception {
		InsertNewStatisticsPlatformReq req =
				InsertNewStatisticsPlatformReq.builder()
						.newStatisticsChannelId(1L)
						.build();

		mockMvc.perform(post("/api/newStatistics/platform")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isBadRequest());

		verify(newStatisticsPlatformService, never()).insertPlatform(any());
	}

	// ========== GET /api/newStatistics/platform - 목록 조회 ==========

	@Test
	@DisplayName("목록 조회 성공 - 전체")
	void getPlatformList_전체_성공() throws Exception {
		GetNewStatisticsPlatformRes res = GetNewStatisticsPlatformRes.builder()
				.list(List.of(
						NewStatisticsPlatformItem.builder()
								.newStatisticsPlatformId(1L)
								.newStatisticsChannelId(1L)
								.channelName("검색엔진")
								.name("구글")
								.createdAt(LocalDateTime.now())
								.updatedAt(LocalDateTime.now())
								.build(),
						NewStatisticsPlatformItem.builder()
								.newStatisticsPlatformId(2L)
								.newStatisticsChannelId(2L)
								.channelName("소셜미디어")
								.name("인스타그램")
								.createdAt(LocalDateTime.now())
								.updatedAt(LocalDateTime.now())
								.build()
				))
				.total(2L)
				.build();

		when(newStatisticsPlatformService.getPlatformList(any()))
				.thenReturn(res);

		mockMvc.perform(get("/api/newStatistics/platform"))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"))
				.andExpect(jsonPath("$.result.total").value(2))
				.andExpect(jsonPath("$.result.list[0].channelName")
						.value("검색엔진"))
				.andExpect(jsonPath("$.result.list[1].channelName")
						.value("소셜미디어"));
	}

	@Test
	@DisplayName("목록 조회 성공 - channelId 필터")
	void getPlatformList_채널필터_성공() throws Exception {
		GetNewStatisticsPlatformRes res = GetNewStatisticsPlatformRes.builder()
				.list(List.of(
						NewStatisticsPlatformItem.builder()
								.newStatisticsPlatformId(1L)
								.newStatisticsChannelId(1L)
								.channelName("검색엔진")
								.name("구글")
								.createdAt(LocalDateTime.now())
								.updatedAt(LocalDateTime.now())
								.build()
				))
				.total(1L)
				.build();

		when(newStatisticsPlatformService.getPlatformList(any()))
				.thenReturn(res);

		mockMvc.perform(get("/api/newStatistics/platform")
						.param("channelId", "1"))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.result.total").value(1));
	}

	// ========== GET /api/newStatistics/platform/{id} - 상세 조회 ==========

	@Test
	@DisplayName("상세 조회 성공")
	void getPlatform_성공() throws Exception {
		NewStatisticsPlatformItem item = NewStatisticsPlatformItem.builder()
				.newStatisticsPlatformId(1L)
				.newStatisticsChannelId(1L)
				.channelName("검색엔진")
				.name("구글")
				.createdAt(LocalDateTime.now())
				.updatedAt(LocalDateTime.now())
				.build();

		when(newStatisticsPlatformService.getPlatform(1L)).thenReturn(item);

		mockMvc.perform(get("/api/newStatistics/platform/1"))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"))
				.andExpect(jsonPath("$.result.newStatisticsPlatformId")
						.value(1))
				.andExpect(jsonPath("$.result.channelName")
						.value("검색엔진"))
				.andExpect(jsonPath("$.result.name").value("구글"));
	}

	@Test
	@DisplayName("상세 조회 실패 - 존재하지 않는 ID")
	void getPlatform_존재하지않음_400() throws Exception {
		when(newStatisticsPlatformService.getPlatform(999L))
				.thenThrow(new CommonException(
						ExceptionCode.NOT_FOUND_NEW_STATISTICS_PLATFORM));

		mockMvc.perform(get("/api/newStatistics/platform/999"))
				.andDo(print())
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E240003"));
	}

	@Test
	@DisplayName("상세 조회 실패 - 잘못된 ID 형식")
	void getPlatform_잘못된ID형식_400() throws Exception {
		mockMvc.perform(get("/api/newStatistics/platform/abc"))
				.andDo(print())
				.andExpect(status().isBadRequest());

		verify(newStatisticsPlatformService, never()).getPlatform(any());
	}

	// ========== POST /api/newStatistics/platform/{id} - 수정 ==========

	@Test
	@DisplayName("수정 성공")
	void updatePlatform_성공() throws Exception {
		UpdateNewStatisticsPlatformReq req =
				UpdateNewStatisticsPlatformReq.builder()
						.newStatisticsChannelId(2L)
						.name("네이버")
						.build();

		doNothing().when(newStatisticsPlatformService)
				.updatePlatform(any(Long.class),
						any(UpdateNewStatisticsPlatformReq.class));

		mockMvc.perform(post("/api/newStatistics/platform/1")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"));
	}

	@Test
	@DisplayName("수정 실패 - 존재하지 않는 ID")
	void updatePlatform_존재하지않음_400() throws Exception {
		UpdateNewStatisticsPlatformReq req =
				UpdateNewStatisticsPlatformReq.builder()
						.newStatisticsChannelId(2L)
						.name("네이버")
						.build();

		doThrow(new CommonException(
				ExceptionCode.NOT_FOUND_NEW_STATISTICS_PLATFORM))
				.when(newStatisticsPlatformService)
				.updatePlatform(any(Long.class),
						any(UpdateNewStatisticsPlatformReq.class));

		mockMvc.perform(post("/api/newStatistics/platform/999")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E240003"));
	}

	@Test
	@DisplayName("수정 실패 - channelId 누락")
	void updatePlatform_channelId누락_400() throws Exception {
		UpdateNewStatisticsPlatformReq req =
				UpdateNewStatisticsPlatformReq.builder()
						.name("네이버")
						.build();

		mockMvc.perform(post("/api/newStatistics/platform/1")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isBadRequest());

		verify(newStatisticsPlatformService, never())
				.updatePlatform(any(Long.class), any());
	}

	@Test
	@DisplayName("수정 실패 - name 누락")
	void updatePlatform_name누락_400() throws Exception {
		UpdateNewStatisticsPlatformReq req =
				UpdateNewStatisticsPlatformReq.builder()
						.newStatisticsChannelId(2L)
						.build();

		mockMvc.perform(post("/api/newStatistics/platform/1")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isBadRequest());

		verify(newStatisticsPlatformService, never())
				.updatePlatform(any(Long.class), any());
	}

	// ========== DELETE /api/newStatistics/platform/{id} - 삭제 ==========

	@Test
	@DisplayName("삭제 성공")
	void deletePlatform_성공() throws Exception {
		doNothing().when(newStatisticsPlatformService)
				.deletePlatform(any(Long.class));

		mockMvc.perform(delete("/api/newStatistics/platform/1"))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"));
	}

	@Test
	@DisplayName("삭제 실패 - 존재하지 않는 ID")
	void deletePlatform_존재하지않음_400() throws Exception {
		doThrow(new CommonException(
				ExceptionCode.NOT_FOUND_NEW_STATISTICS_PLATFORM))
				.when(newStatisticsPlatformService)
				.deletePlatform(any(Long.class));

		mockMvc.perform(delete("/api/newStatistics/platform/999"))
				.andDo(print())
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E240003"));
	}
}
