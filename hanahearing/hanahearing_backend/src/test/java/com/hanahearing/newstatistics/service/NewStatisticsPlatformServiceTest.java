package com.hanahearing.newstatistics.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.authentication.security.TokenProvider;
import com.hanahearing.domain.NewStatisticsPlatform;
import com.hanahearing.exception.CommonException;
import com.hanahearing.newstatistics.dto.model.NewStatisticsPlatformItem;
import com.hanahearing.newstatistics.dto.request.GetNewStatisticsPlatformReq;
import com.hanahearing.newstatistics.dto.request.InsertNewStatisticsPlatformReq;
import com.hanahearing.newstatistics.dto.request.UpdateNewStatisticsPlatformReq;
import com.hanahearing.newstatistics.dto.response.GetNewStatisticsPlatformRes;
import com.hanahearing.newstatistics.mapper.NewStatisticsPlatformMapper;
import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.boot.test.mock.mockito.MockBean;

@ExtendWith(MockitoExtension.class)
@DisplayName("NewStatisticsPlatformService 단위 테스트")
public class NewStatisticsPlatformServiceTest {

	@MockBean
	private TokenProvider tokenProvider;

	@Mock
	private NewStatisticsPlatformMapper newStatisticsPlatformMapper;

	@InjectMocks
	private NewStatisticsPlatformService newStatisticsPlatformService;

	// ========== 테스트 데이터 빌더 ==========

	private NewStatisticsPlatformItem buildPlatformItem() {
		return NewStatisticsPlatformItem.builder()
				.newStatisticsPlatformId(1L)
				.newStatisticsChannelId(1L)
				.channelName("검색엔진")
				.name("구글")
				.createdAt(LocalDateTime.now())
				.updatedAt(LocalDateTime.now())
				.build();
	}

	private InsertNewStatisticsPlatformReq buildInsertReq() {
		return InsertNewStatisticsPlatformReq.builder()
				.newStatisticsChannelId(1L)
				.name("구글")
				.build();
	}

	private UpdateNewStatisticsPlatformReq buildUpdateReq() {
		return UpdateNewStatisticsPlatformReq.builder()
				.newStatisticsChannelId(2L)
				.name("네이버")
				.build();
	}

	private GetNewStatisticsPlatformReq buildGetReqAll() {
		return GetNewStatisticsPlatformReq.builder().build();
	}

	private GetNewStatisticsPlatformReq buildGetReqFiltered() {
		return GetNewStatisticsPlatformReq.builder()
				.channelId(1L)
				.build();
	}

	// ========== insertPlatform 테스트 ==========

	@Nested
	@DisplayName("insertPlatform 테스트")
	class InsertPlatformTest {

		@Test
		@DisplayName("정상 등록")
		void insertPlatform_성공() {
			// given
			InsertNewStatisticsPlatformReq req = buildInsertReq();

			doAnswer(invocation -> {
				invocation.getArgument(0, NewStatisticsPlatform.class)
						.setNewStatisticsPlatformId(10L);
				return null;
			}).when(newStatisticsPlatformMapper)
					.insertPlatform(any(NewStatisticsPlatform.class));

			// when
			Long platformId =
					newStatisticsPlatformService.insertPlatform(req);

			// then
			assertThat(platformId).isEqualTo(10L);

			ArgumentCaptor<NewStatisticsPlatform> captor =
					ArgumentCaptor.forClass(NewStatisticsPlatform.class);
			verify(newStatisticsPlatformMapper).insertPlatform(captor.capture());
			assertThat(captor.getValue().getNewStatisticsChannelId())
					.isEqualTo(1L);
			assertThat(captor.getValue().getName()).isEqualTo("구글");
		}
	}

	// ========== getPlatformList 테스트 ==========

	@Nested
	@DisplayName("getPlatformList 테스트")
	class GetPlatformListTest {

		@Test
		@DisplayName("전체 목록 조회 성공")
		void getPlatformList_전체조회_성공() {
			// given
			GetNewStatisticsPlatformReq req = buildGetReqAll();

			List<NewStatisticsPlatformItem> items = List.of(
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
							.newStatisticsChannelId(1L)
							.channelName("검색엔진")
							.name("네이버")
							.createdAt(LocalDateTime.now())
							.updatedAt(LocalDateTime.now())
							.build(),
					NewStatisticsPlatformItem.builder()
							.newStatisticsPlatformId(3L)
							.newStatisticsChannelId(2L)
							.channelName("소셜미디어")
							.name("인스타그램")
							.createdAt(LocalDateTime.now())
							.updatedAt(LocalDateTime.now())
							.build()
			);

			when(newStatisticsPlatformMapper.selectPlatformList(req))
					.thenReturn(items);

			// when
			GetNewStatisticsPlatformRes result =
					newStatisticsPlatformService.getPlatformList(req);

			// then
			assertThat(result.getList()).hasSize(3);
			assertThat(result.getTotal()).isEqualTo(3L);

			// channelName 포함 확인
			assertThat(result.getList().get(0).getChannelName())
					.isEqualTo("검색엔진");
			assertThat(result.getList().get(2).getChannelName())
					.isEqualTo("소셜미디어");
		}

		@Test
		@DisplayName("채널 필터 목록 조회 성공")
		void getPlatformList_채널필터_성공() {
			// given
			GetNewStatisticsPlatformReq req = buildGetReqFiltered();

			List<NewStatisticsPlatformItem> items = List.of(
					NewStatisticsPlatformItem.builder()
							.newStatisticsPlatformId(1L)
							.newStatisticsChannelId(1L)
							.channelName("검색엔진")
							.name("구글")
							.createdAt(LocalDateTime.now())
							.updatedAt(LocalDateTime.now())
							.build()
			);

			when(newStatisticsPlatformMapper.selectPlatformList(req))
					.thenReturn(items);

			// when
			GetNewStatisticsPlatformRes result =
					newStatisticsPlatformService.getPlatformList(req);

			// then
			assertThat(result.getList()).hasSize(1);
			assertThat(result.getTotal()).isEqualTo(1L);

			// 모든 결과가 동일 채널
			assertThat(result.getList().stream()
					.allMatch(item ->
							item.getNewStatisticsChannelId().equals(1L)))
					.isTrue();
		}

		@Test
		@DisplayName("빈 목록 조회")
		void getPlatformList_빈목록() {
			// given
			GetNewStatisticsPlatformReq req = buildGetReqAll();
			when(newStatisticsPlatformMapper.selectPlatformList(req))
					.thenReturn(Collections.emptyList());

			// when
			GetNewStatisticsPlatformRes result =
					newStatisticsPlatformService.getPlatformList(req);

			// then
			assertThat(result.getList()).isEmpty();
			assertThat(result.getTotal()).isEqualTo(0L);
		}
	}

	// ========== getPlatform 테스트 ==========

	@Nested
	@DisplayName("getPlatform 테스트")
	class GetPlatformTest {

		@Test
		@DisplayName("상세 조회 성공")
		void getPlatform_성공() {
			// given
			Long platformId = 1L;
			NewStatisticsPlatformItem item = buildPlatformItem();
			when(newStatisticsPlatformMapper.selectPlatform(platformId))
					.thenReturn(item);

			// when
			NewStatisticsPlatformItem result =
					newStatisticsPlatformService.getPlatform(platformId);

			// then
			assertThat(result).isNotNull();
			assertThat(result.getNewStatisticsPlatformId()).isEqualTo(1L);
			assertThat(result.getNewStatisticsChannelId()).isEqualTo(1L);
			assertThat(result.getChannelName()).isEqualTo("검색엔진");
			assertThat(result.getName()).isEqualTo("구글");
		}

		@Test
		@DisplayName("상세 조회 실패 - 데이터 없음")
		void getPlatform_데이터없음_예외() {
			// given
			Long platformId = 999L;
			when(newStatisticsPlatformMapper.selectPlatform(platformId))
					.thenReturn(null);

			// when & then
			assertThatThrownBy(() ->
					newStatisticsPlatformService.getPlatform(platformId))
					.isInstanceOf(CommonException.class)
					.extracting("code")
					.isEqualTo("E240003");
		}
	}

	// ========== updatePlatform 테스트 ==========

	@Nested
	@DisplayName("updatePlatform 테스트")
	class UpdatePlatformTest {

		@Test
		@DisplayName("수정 성공 - 채널 변경 포함")
		void updatePlatform_채널변경_성공() {
			// given
			Long platformId = 1L;
			UpdateNewStatisticsPlatformReq req = buildUpdateReq();
			when(newStatisticsPlatformMapper.selectPlatform(platformId))
					.thenReturn(buildPlatformItem());

			// when
			newStatisticsPlatformService.updatePlatform(platformId, req);

			// then
			ArgumentCaptor<NewStatisticsPlatform> captor =
					ArgumentCaptor.forClass(NewStatisticsPlatform.class);
			verify(newStatisticsPlatformMapper).updatePlatform(captor.capture());
			assertThat(captor.getValue().getNewStatisticsPlatformId())
					.isEqualTo(1L);
			assertThat(captor.getValue().getNewStatisticsChannelId())
					.isEqualTo(2L);
			assertThat(captor.getValue().getName()).isEqualTo("네이버");
		}

		@Test
		@DisplayName("수정 실패 - 데이터 없음")
		void updatePlatform_데이터없음_예외() {
			// given
			Long platformId = 999L;
			UpdateNewStatisticsPlatformReq req = buildUpdateReq();
			when(newStatisticsPlatformMapper.selectPlatform(platformId))
					.thenReturn(null);

			// when & then
			assertThatThrownBy(() ->
					newStatisticsPlatformService.updatePlatform(
							platformId, req))
					.isInstanceOf(CommonException.class)
					.extracting("code")
					.isEqualTo("E240003");

			verify(newStatisticsPlatformMapper, never())
					.updatePlatform(any());
		}
	}

	// ========== deletePlatform 테스트 ==========

	@Nested
	@DisplayName("deletePlatform 테스트")
	class DeletePlatformTest {

		@Test
		@DisplayName("삭제 성공 - 논리 삭제")
		void deletePlatform_성공() {
			// given
			Long platformId = 1L;
			when(newStatisticsPlatformMapper.selectPlatform(platformId))
					.thenReturn(buildPlatformItem());

			// when
			newStatisticsPlatformService.deletePlatform(platformId);

			// then
			verify(newStatisticsPlatformMapper).selectPlatform(platformId);
			verify(newStatisticsPlatformMapper).deletePlatform(platformId);
		}

		@Test
		@DisplayName("삭제 실패 - 데이터 없음")
		void deletePlatform_데이터없음_예외() {
			// given
			Long platformId = 999L;
			when(newStatisticsPlatformMapper.selectPlatform(platformId))
					.thenReturn(null);

			// when & then
			assertThatThrownBy(() ->
					newStatisticsPlatformService.deletePlatform(platformId))
					.isInstanceOf(CommonException.class)
					.extracting("code")
					.isEqualTo("E240003");

			verify(newStatisticsPlatformMapper, never())
					.deletePlatform(any());
		}
	}
}
