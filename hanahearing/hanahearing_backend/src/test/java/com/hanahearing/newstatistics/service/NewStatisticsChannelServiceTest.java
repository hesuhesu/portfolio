package com.hanahearing.newstatistics.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.authentication.security.TokenProvider;
import com.hanahearing.domain.NewStatisticsChannel;
import com.hanahearing.exception.CommonException;
import com.hanahearing.newstatistics.dto.model.NewStatisticsChannelItem;
import com.hanahearing.newstatistics.dto.request.InsertNewStatisticsChannelReq;
import com.hanahearing.newstatistics.dto.request.UpdateNewStatisticsChannelReq;
import com.hanahearing.newstatistics.dto.response.GetNewStatisticsChannelRes;
import com.hanahearing.newstatistics.mapper.NewStatisticsChannelMapper;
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
@DisplayName("NewStatisticsChannelService 단위 테스트")
public class NewStatisticsChannelServiceTest {

	@MockBean
	private TokenProvider tokenProvider;

	@Mock
	private NewStatisticsChannelMapper newStatisticsChannelMapper;

	@InjectMocks
	private NewStatisticsChannelService newStatisticsChannelService;

	// ========== 테스트 데이터 빌더 ==========

	private NewStatisticsChannelItem buildChannelItem() {
		return NewStatisticsChannelItem.builder()
				.newStatisticsChannelId(1L)
				.name("검색엔진")
				.createdAt(LocalDateTime.now())
				.updatedAt(LocalDateTime.now())
				.build();
	}

	private InsertNewStatisticsChannelReq buildInsertReq() {
		return InsertNewStatisticsChannelReq.builder()
				.name("검색엔진")
				.build();
	}

	private UpdateNewStatisticsChannelReq buildUpdateReq() {
		return UpdateNewStatisticsChannelReq.builder()
				.name("소셜미디어")
				.build();
	}

	// ========== insertChannel 테스트 ==========

	@Nested
	@DisplayName("insertChannel 테스트")
	class InsertChannelTest {

		@Test
		@DisplayName("정상 등록")
		void insertChannel_성공() {
			// given
			InsertNewStatisticsChannelReq req = buildInsertReq();

			doAnswer(invocation -> {
				invocation.getArgument(0, NewStatisticsChannel.class)
						.setNewStatisticsChannelId(1L);
				return null;
			}).when(newStatisticsChannelMapper)
					.insertChannel(any(NewStatisticsChannel.class));

			// when
			Long channelId = newStatisticsChannelService.insertChannel(req);

			// then
			assertThat(channelId).isEqualTo(1L);

			ArgumentCaptor<NewStatisticsChannel> captor =
					ArgumentCaptor.forClass(NewStatisticsChannel.class);
			verify(newStatisticsChannelMapper).insertChannel(captor.capture());
			assertThat(captor.getValue().getName()).isEqualTo("검색엔진");
		}
	}

	// ========== getChannelList 테스트 ==========

	@Nested
	@DisplayName("getChannelList 테스트")
	class GetChannelListTest {

		@Test
		@DisplayName("목록 조회 성공")
		void getChannelList_성공() {
			// given
			List<NewStatisticsChannelItem> items = List.of(
					buildChannelItem(),
					NewStatisticsChannelItem.builder()
							.newStatisticsChannelId(2L)
							.name("소셜미디어")
							.createdAt(LocalDateTime.now())
							.updatedAt(LocalDateTime.now())
							.build()
			);

			when(newStatisticsChannelMapper.selectChannelList())
					.thenReturn(items);

			// when
			GetNewStatisticsChannelRes result =
					newStatisticsChannelService.getChannelList();

			// then
			assertThat(result.getList()).hasSize(2);
			assertThat(result.getTotal()).isEqualTo(2L);
		}

		@Test
		@DisplayName("빈 목록 조회")
		void getChannelList_빈목록() {
			// given
			when(newStatisticsChannelMapper.selectChannelList())
					.thenReturn(Collections.emptyList());

			// when
			GetNewStatisticsChannelRes result =
					newStatisticsChannelService.getChannelList();

			// then
			assertThat(result.getList()).isEmpty();
			assertThat(result.getTotal()).isEqualTo(0L);
		}
	}

	// ========== getChannel 테스트 ==========

	@Nested
	@DisplayName("getChannel 테스트")
	class GetChannelTest {

		@Test
		@DisplayName("상세 조회 성공")
		void getChannel_성공() {
			// given
			Long channelId = 1L;
			NewStatisticsChannelItem item = buildChannelItem();
			when(newStatisticsChannelMapper.selectChannel(channelId))
					.thenReturn(item);

			// when
			NewStatisticsChannelItem result =
					newStatisticsChannelService.getChannel(channelId);

			// then
			assertThat(result).isNotNull();
			assertThat(result.getNewStatisticsChannelId()).isEqualTo(1L);
			assertThat(result.getName()).isEqualTo("검색엔진");
		}

		@Test
		@DisplayName("상세 조회 실패 - 데이터 없음")
		void getChannel_데이터없음_예외() {
			// given
			Long channelId = 999L;
			when(newStatisticsChannelMapper.selectChannel(channelId))
					.thenReturn(null);

			// when & then
			assertThatThrownBy(
					() -> newStatisticsChannelService.getChannel(channelId))
					.isInstanceOf(CommonException.class)
					.extracting("code")
					.isEqualTo("E240002");
		}
	}

	// ========== updateChannel 테스트 ==========

	@Nested
	@DisplayName("updateChannel 테스트")
	class UpdateChannelTest {

		@Test
		@DisplayName("수정 성공")
		void updateChannel_성공() {
			// given
			Long channelId = 1L;
			UpdateNewStatisticsChannelReq req = buildUpdateReq();
			when(newStatisticsChannelMapper.selectChannel(channelId))
					.thenReturn(buildChannelItem());

			// when
			newStatisticsChannelService.updateChannel(channelId, req);

			// then
			ArgumentCaptor<NewStatisticsChannel> captor =
					ArgumentCaptor.forClass(NewStatisticsChannel.class);
			verify(newStatisticsChannelMapper).updateChannel(captor.capture());
			assertThat(captor.getValue().getNewStatisticsChannelId())
					.isEqualTo(1L);
			assertThat(captor.getValue().getName()).isEqualTo("소셜미디어");
		}

		@Test
		@DisplayName("수정 실패 - 데이터 없음")
		void updateChannel_데이터없음_예외() {
			// given
			Long channelId = 999L;
			UpdateNewStatisticsChannelReq req = buildUpdateReq();
			when(newStatisticsChannelMapper.selectChannel(channelId))
					.thenReturn(null);

			// when & then
			assertThatThrownBy(() ->
					newStatisticsChannelService.updateChannel(channelId, req))
					.isInstanceOf(CommonException.class)
					.extracting("code")
					.isEqualTo("E240002");

			verify(newStatisticsChannelMapper, never())
					.updateChannel(any());
		}
	}

	// ========== deleteChannel 테스트 ==========

	@Nested
	@DisplayName("deleteChannel 테스트")
	class DeleteChannelTest {

		@Test
		@DisplayName("삭제 성공 - 논리 삭제")
		void deleteChannel_성공() {
			// given
			Long channelId = 1L;
			when(newStatisticsChannelMapper.selectChannel(channelId))
					.thenReturn(buildChannelItem());

			// when
			newStatisticsChannelService.deleteChannel(channelId);

			// then
			verify(newStatisticsChannelMapper).selectChannel(channelId);
			verify(newStatisticsChannelMapper).deleteChannel(channelId);
		}

		@Test
		@DisplayName("삭제 실패 - 데이터 없음")
		void deleteChannel_데이터없음_예외() {
			// given
			Long channelId = 999L;
			when(newStatisticsChannelMapper.selectChannel(channelId))
					.thenReturn(null);

			// when & then
			assertThatThrownBy(
					() -> newStatisticsChannelService.deleteChannel(channelId))
					.isInstanceOf(CommonException.class)
					.extracting("code")
					.isEqualTo("E240002");

			verify(newStatisticsChannelMapper, never())
					.deleteChannel(any());
		}
	}
}
