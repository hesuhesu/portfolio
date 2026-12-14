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
import com.hanahearing.newstatistics.dto.model.NewStatisticsChannelItem;
import com.hanahearing.newstatistics.dto.request.InsertNewStatisticsChannelReq;
import com.hanahearing.newstatistics.dto.request.UpdateNewStatisticsChannelReq;
import com.hanahearing.newstatistics.dto.response.GetNewStatisticsChannelRes;
import com.hanahearing.newstatistics.service.NewStatisticsChannelService;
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

@WebMvcTest(NewStatisticsChannelController.class)
@AutoConfigureMockMvc(addFilters = false)
@DisplayName("NewStatisticsChannelController 단위 테스트")
public class NewStatisticsChannelControllerUnitTest {

	@Autowired
	private MockMvc mockMvc;

	@Autowired
	private ObjectMapper objectMapper;

	@MockBean
	private TokenProvider tokenProvider;

	@MockBean
	private NewStatisticsChannelService newStatisticsChannelService;

	// ========== POST /api/newStatistics/channel - 등록 ==========

	@Test
	@DisplayName("등록 성공")
	void insertChannel_성공() throws Exception {
		InsertNewStatisticsChannelReq req = InsertNewStatisticsChannelReq.builder()
				.name("검색엔진")
				.build();

		when(newStatisticsChannelService.insertChannel(any()))
				.thenReturn(1L);

		mockMvc.perform(post("/api/newStatistics/channel")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"))
				.andExpect(jsonPath("$.result").value(1));
	}

	@Test
	@DisplayName("등록 실패 - name 누락")
	void insertChannel_name누락_400() throws Exception {
		InsertNewStatisticsChannelReq req = InsertNewStatisticsChannelReq.builder()
				.build();

		mockMvc.perform(post("/api/newStatistics/channel")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isBadRequest());

		verify(newStatisticsChannelService, never()).insertChannel(any());
	}

	@Test
	@DisplayName("등록 실패 - name 빈 문자열")
	void insertChannel_name빈문자열_400() throws Exception {
		String json = "{\"name\":\"\"}";

		mockMvc.perform(post("/api/newStatistics/channel")
						.contentType(MediaType.APPLICATION_JSON)
						.content(json))
				.andDo(print())
				.andExpect(status().isBadRequest());

		verify(newStatisticsChannelService, never()).insertChannel(any());
	}

	// ========== GET /api/newStatistics/channel - 목록 조회 ==========

	@Test
	@DisplayName("목록 조회 성공")
	void getChannelList_성공() throws Exception {
		GetNewStatisticsChannelRes res = GetNewStatisticsChannelRes.builder()
				.list(List.of(
						NewStatisticsChannelItem.builder()
								.newStatisticsChannelId(1L)
								.name("검색엔진")
								.createdAt(LocalDateTime.now())
								.updatedAt(LocalDateTime.now())
								.build(),
						NewStatisticsChannelItem.builder()
								.newStatisticsChannelId(2L)
								.name("소셜미디어")
								.createdAt(LocalDateTime.now())
								.updatedAt(LocalDateTime.now())
								.build()
				))
				.total(2L)
				.build();

		when(newStatisticsChannelService.getChannelList()).thenReturn(res);

		mockMvc.perform(get("/api/newStatistics/channel"))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"))
				.andExpect(jsonPath("$.result.total").value(2))
				.andExpect(jsonPath("$.result.list[0].newStatisticsChannelId")
						.value(1))
				.andExpect(jsonPath("$.result.list[1].name")
						.value("소셜미디어"));
	}

	@Test
	@DisplayName("빈 목록 조회")
	void getChannelList_빈목록() throws Exception {
		GetNewStatisticsChannelRes res = GetNewStatisticsChannelRes.builder()
				.list(List.of())
				.total(0L)
				.build();

		when(newStatisticsChannelService.getChannelList()).thenReturn(res);

		mockMvc.perform(get("/api/newStatistics/channel"))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.result.total").value(0))
				.andExpect(jsonPath("$.result.list").isEmpty());
	}

	// ========== GET /api/newStatistics/channel/{id} - 상세 조회 ==========

	@Test
	@DisplayName("상세 조회 성공")
	void getChannel_성공() throws Exception {
		NewStatisticsChannelItem item = NewStatisticsChannelItem.builder()
				.newStatisticsChannelId(1L)
				.name("검색엔진")
				.createdAt(LocalDateTime.now())
				.updatedAt(LocalDateTime.now())
				.build();

		when(newStatisticsChannelService.getChannel(1L)).thenReturn(item);

		mockMvc.perform(get("/api/newStatistics/channel/1"))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"))
				.andExpect(jsonPath("$.result.newStatisticsChannelId")
						.value(1))
				.andExpect(jsonPath("$.result.name").value("검색엔진"));
	}

	@Test
	@DisplayName("상세 조회 실패 - 존재하지 않는 ID")
	void getChannel_존재하지않음_400() throws Exception {
		when(newStatisticsChannelService.getChannel(999L))
				.thenThrow(new CommonException(
						ExceptionCode.NOT_FOUND_NEW_STATISTICS_CHANNEL));

		mockMvc.perform(get("/api/newStatistics/channel/999"))
				.andDo(print())
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E240002"));
	}

	@Test
	@DisplayName("상세 조회 실패 - 잘못된 ID 형식")
	void getChannel_잘못된ID형식_400() throws Exception {
		mockMvc.perform(get("/api/newStatistics/channel/abc"))
				.andDo(print())
				.andExpect(status().isBadRequest());

		verify(newStatisticsChannelService, never()).getChannel(any());
	}

	// ========== POST /api/newStatistics/channel/{id} - 수정 ==========

	@Test
	@DisplayName("수정 성공")
	void updateChannel_성공() throws Exception {
		UpdateNewStatisticsChannelReq req = UpdateNewStatisticsChannelReq.builder()
				.name("소셜미디어")
				.build();

		doNothing().when(newStatisticsChannelService)
				.updateChannel(any(Long.class),
						any(UpdateNewStatisticsChannelReq.class));

		mockMvc.perform(post("/api/newStatistics/channel/1")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"));
	}

	@Test
	@DisplayName("수정 실패 - 존재하지 않는 ID")
	void updateChannel_존재하지않음_400() throws Exception {
		UpdateNewStatisticsChannelReq req = UpdateNewStatisticsChannelReq.builder()
				.name("소셜미디어")
				.build();

		doThrow(new CommonException(
				ExceptionCode.NOT_FOUND_NEW_STATISTICS_CHANNEL))
				.when(newStatisticsChannelService)
				.updateChannel(any(Long.class),
						any(UpdateNewStatisticsChannelReq.class));

		mockMvc.perform(post("/api/newStatistics/channel/999")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E240002"));
	}

	@Test
	@DisplayName("수정 실패 - name 누락")
	void updateChannel_name누락_400() throws Exception {
		UpdateNewStatisticsChannelReq req = UpdateNewStatisticsChannelReq.builder()
				.build();

		mockMvc.perform(post("/api/newStatistics/channel/1")
						.contentType(MediaType.APPLICATION_JSON)
						.content(objectMapper.writeValueAsString(req)))
				.andDo(print())
				.andExpect(status().isBadRequest());

		verify(newStatisticsChannelService, never())
				.updateChannel(any(Long.class), any());
	}

	// ========== DELETE /api/newStatistics/channel/{id} - 삭제 ==========

	@Test
	@DisplayName("삭제 성공")
	void deleteChannel_성공() throws Exception {
		doNothing().when(newStatisticsChannelService)
				.deleteChannel(any(Long.class));

		mockMvc.perform(delete("/api/newStatistics/channel/1"))
				.andDo(print())
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"));
	}

	@Test
	@DisplayName("삭제 실패 - 존재하지 않는 ID")
	void deleteChannel_존재하지않음_400() throws Exception {
		doThrow(new CommonException(
				ExceptionCode.NOT_FOUND_NEW_STATISTICS_CHANNEL))
				.when(newStatisticsChannelService).deleteChannel(any(Long.class));

		mockMvc.perform(delete("/api/newStatistics/channel/999"))
				.andDo(print())
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E240002"));
	}
}
