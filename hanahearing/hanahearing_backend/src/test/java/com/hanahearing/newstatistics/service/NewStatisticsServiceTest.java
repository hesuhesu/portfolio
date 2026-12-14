package com.hanahearing.newstatistics.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.authentication.security.TokenProvider;
import com.hanahearing.domain.NewStatistics;
import com.hanahearing.domain.NewStatisticsAd;
import com.hanahearing.domain.NewStatisticsAdSub;
import com.hanahearing.exception.CommonException;
import com.hanahearing.newstatistics.dto.model.GetNewStatisticsItem;
import com.hanahearing.newstatistics.dto.model.InsertNewStatisticsAdItem;
import com.hanahearing.newstatistics.dto.model.InsertNewStatisticsAdSubItem;
import com.hanahearing.newstatistics.dto.model.NewStatisticsItemData;
import com.hanahearing.newstatistics.dto.request.GetNewStatisticsReq;
import com.hanahearing.newstatistics.dto.request.InsertNewStatisticsReq;
import com.hanahearing.newstatistics.dto.request.UpdateNewStatisticsReq;
import com.hanahearing.newstatistics.dto.response.GetNewStatisticsRes;
import com.hanahearing.newstatistics.mapper.NewStatisticsMapper;
import java.math.BigDecimal;
import java.time.LocalDate;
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
@DisplayName("NewStatisticsService 단위 테스트")
public class NewStatisticsServiceTest {

	@MockBean
	private TokenProvider tokenProvider;

	@Mock
	private NewStatisticsMapper newStatisticsMapper;

	@InjectMocks
	private NewStatisticsService newStatisticsService;

	// ========== 테스트 데이터 빌더 ==========

	private InsertNewStatisticsReq buildInsertReq() {
		return InsertNewStatisticsReq.builder()
				.franchiseId(1L)
				.baseAt("2026-04")
				.labor1(100000L)
				.labor2(200000L)
				.rentExpense(500000L)
				.operatingExpense(300000L)
				.adList(List.of(
						InsertNewStatisticsAdItem.builder()
								.newStatisticsChannelId(1L)
								.subList(List.of(
										InsertNewStatisticsAdSubItem.builder()
												.newStatisticsPlatformId(1L)
												.price(50000L)
												.build()
								))
								.build()
				))
				.build();
	}

	private InsertNewStatisticsReq buildInsertReqNoAd() {
		return InsertNewStatisticsReq.builder()
				.franchiseId(1L)
				.baseAt("2026-04")
				.labor1(100000L)
				.rentExpense(500000L)
				.build();
	}

	private UpdateNewStatisticsReq buildUpdateReq() {
		return UpdateNewStatisticsReq.builder()
				.labor1(150000L)
				.labor2(250000L)
				.rentExpense(600000L)
				.adList(List.of(
						InsertNewStatisticsAdItem.builder()
								.newStatisticsChannelId(2L)
								.subList(List.of(
										InsertNewStatisticsAdSubItem.builder()
												.newStatisticsPlatformId(3L)
												.price(80000L)
												.build()
								))
								.build()
				))
				.build();
	}

	private NewStatisticsItemData buildDetailData() {
		return NewStatisticsItemData.builder()
				.newStatisticsId(1L)
				.franchiseId(1L)
				.baseAt(LocalDate.of(2026, 4, 1))
				.purchaseTotal(1000000L)
				.saleTotal(3000000L)
				.royaltyTotal(500000L)
				.labor1(100000L)
				.labor2(200000L)
				.rentExpense(500000L)
				.createdAt(LocalDateTime.now())
				.updatedAt(LocalDateTime.now())
				.build();
	}

	private GetNewStatisticsReq buildGetReq() {
		return GetNewStatisticsReq.builder()
				.franchiseId(1L)
				.startAt("2026-01")
				.endAt("2026-04")
				.build();
	}

	// ========== insertStat 테스트 ==========

	@Nested
	@DisplayName("insertStat 테스트")
	class InsertStatTest {

		@Test
		@DisplayName("정상 등록 - 경비만 (광고비 없음)")
		void insertStat_경비만_성공() {
			// given
			InsertNewStatisticsReq req = buildInsertReqNoAd();

			doAnswer(invocation -> {
				invocation.getArgument(0, NewStatistics.class)
						.setNewStatisticsId(1L);
				return null;
			}).when(newStatisticsMapper)
					.insertNewStatistics(any(NewStatistics.class));

			// when
			newStatisticsService.insertStat(req);

			// then
			ArgumentCaptor<NewStatistics> captor =
					ArgumentCaptor.forClass(NewStatistics.class);
			verify(newStatisticsMapper).insertNewStatistics(captor.capture());

			NewStatistics captured = captor.getValue();
			assertThat(captured.getFranchiseId()).isEqualTo(1L);
			assertThat(captured.getBaseAt()).isEqualTo(LocalDate.of(2026, 4, 1));
			assertThat(captured.getLabor1()).isEqualTo(100000L);
			assertThat(captured.getRentExpense()).isEqualTo(500000L);

			verify(newStatisticsMapper, never())
					.insertNewStatisticsAd(any());
		}

		@Test
		@DisplayName("정상 등록 - 경비 + 광고비 포함")
		void insertStat_광고비포함_성공() {
			// given
			InsertNewStatisticsReq req = buildInsertReq();

			doAnswer(invocation -> {
				invocation.getArgument(0, NewStatistics.class)
						.setNewStatisticsId(10L);
				return null;
			}).when(newStatisticsMapper)
					.insertNewStatistics(any(NewStatistics.class));

			doAnswer(invocation -> {
				invocation.getArgument(0, NewStatisticsAd.class)
						.setNewStatisticsAdId(100L);
				return null;
			}).when(newStatisticsMapper)
					.insertNewStatisticsAd(any(NewStatisticsAd.class));

			// when
			newStatisticsService.insertStat(req);

			// then
			verify(newStatisticsMapper)
					.insertNewStatistics(any(NewStatistics.class));

			ArgumentCaptor<NewStatisticsAd> adCaptor =
					ArgumentCaptor.forClass(NewStatisticsAd.class);
			verify(newStatisticsMapper).insertNewStatisticsAd(adCaptor.capture());
			assertThat(adCaptor.getValue().getNewStatisticsId()).isEqualTo(10L);
			assertThat(adCaptor.getValue().getNewStatisticsChannelId())
					.isEqualTo(1L);

			ArgumentCaptor<NewStatisticsAdSub> subCaptor =
					ArgumentCaptor.forClass(NewStatisticsAdSub.class);
			verify(newStatisticsMapper)
					.insertNewStatisticsAdSub(subCaptor.capture());
			assertThat(subCaptor.getValue().getNewStatisticsAdId()).isEqualTo(100L);
			assertThat(subCaptor.getValue().getNewStatisticsPlatformId())
					.isEqualTo(1L);
			assertThat(subCaptor.getValue().getPrice()).isEqualTo(50000L);
		}

		@Test
		@DisplayName("정상 등록 - 광고비 여러 채널 + 여러 플랫폼")
		void insertStat_다중광고비_성공() {
			// given
			InsertNewStatisticsReq req = InsertNewStatisticsReq.builder()
					.franchiseId(1L)
					.baseAt("2026-04")
					.adList(List.of(
							InsertNewStatisticsAdItem.builder()
									.newStatisticsChannelId(1L)
									.subList(List.of(
											InsertNewStatisticsAdSubItem.builder()
													.newStatisticsPlatformId(1L)
													.price(10000L).build(),
											InsertNewStatisticsAdSubItem.builder()
													.newStatisticsPlatformId(2L)
													.price(20000L).build()
									))
									.build(),
							InsertNewStatisticsAdItem.builder()
									.newStatisticsChannelId(2L)
									.subList(List.of(
											InsertNewStatisticsAdSubItem.builder()
													.newStatisticsPlatformId(3L)
													.price(30000L).build()
									))
									.build()
					))
					.build();

			doAnswer(invocation -> {
				invocation.getArgument(0, NewStatistics.class)
						.setNewStatisticsId(1L);
				return null;
			}).when(newStatisticsMapper)
					.insertNewStatistics(any(NewStatistics.class));

			// when
			newStatisticsService.insertStat(req);

			// then
			verify(newStatisticsMapper, times(2))
					.insertNewStatisticsAd(any());
			verify(newStatisticsMapper, times(3))
					.insertNewStatisticsAdSub(any());
		}
	}

	// ========== getStat 테스트 ==========

	@Nested
	@DisplayName("getStat 테스트")
	class GetStatTest {

		@Test
		@DisplayName("목록 조회 성공 - 순이익 계산")
		void getStat_순이익계산_성공() {
			// given
			GetNewStatisticsReq req = buildGetReq();

			GetNewStatisticsItem item1 = GetNewStatisticsItem.builder()
					.newStatisticsId(1L)
					.franchiseId(1L)
					.franchiseName("HH점")
					.baseAt("2026-04")
					.saleAmount(new BigDecimal("3000000"))
					.purchaseAmount(new BigDecimal("1000000"))
					.build();

			GetNewStatisticsItem item2 = GetNewStatisticsItem.builder()
					.newStatisticsId(2L)
					.franchiseId(1L)
					.franchiseName("HH점")
					.baseAt("2026-03")
					.saleAmount(new BigDecimal("5000000"))
					.purchaseAmount(new BigDecimal("2000000"))
					.build();

			when(newStatisticsMapper.countStatisticsSummary(req)).thenReturn(2);
			when(newStatisticsMapper.selectStatisticsSummary(req))
					.thenReturn(List.of(item1, item2));

			// when
			GetNewStatisticsRes result = newStatisticsService.getStat(req);

			// then
			assertThat(result.getList()).hasSize(2);
			assertThat(result.getTotal()).isEqualTo(2L);
			assertThat(result.getList().get(0).getProfitAmount())
					.isEqualByComparingTo(new BigDecimal("2000000"));
			assertThat(result.getList().get(1).getProfitAmount())
					.isEqualByComparingTo(new BigDecimal("3000000"));
		}

		@Test
		@DisplayName("빈 목록 조회")
		void getStat_빈목록() {
			// given
			GetNewStatisticsReq req = buildGetReq();

			when(newStatisticsMapper.countStatisticsSummary(req)).thenReturn(0);
			when(newStatisticsMapper.selectStatisticsSummary(req))
					.thenReturn(Collections.emptyList());

			// when
			GetNewStatisticsRes result = newStatisticsService.getStat(req);

			// then
			assertThat(result.getList()).isEmpty();
			assertThat(result.getTotal()).isEqualTo(0L);
		}
	}

	// ========== getStatDetail 테스트 ==========

	@Nested
	@DisplayName("getStatDetail 테스트")
	class GetStatDetailTest {

		@Test
		@DisplayName("상세 조회 성공")
		void getStatDetail_성공() {
			// given
			Long id = 1L;
			NewStatisticsItemData detail = buildDetailData();
			when(newStatisticsMapper.selectStatDetail(id)).thenReturn(detail);

			// when
			NewStatisticsItemData result =
					newStatisticsService.getStatDetail(id);

			// then
			assertThat(result).isNotNull();
			assertThat(result.getNewStatisticsId()).isEqualTo(1L);
			assertThat(result.getSaleTotal()).isEqualTo(3000000L);
			assertThat(result.getPurchaseTotal()).isEqualTo(1000000L);
			assertThat(result.getRoyaltyTotal()).isEqualTo(500000L);
		}

		@Test
		@DisplayName("상세 조회 실패 - 데이터 없음")
		void getStatDetail_데이터없음_예외() {
			// given
			Long id = 999L;
			when(newStatisticsMapper.selectStatDetail(id)).thenReturn(null);

			// when & then
			assertThatThrownBy(() -> newStatisticsService.getStatDetail(id))
					.isInstanceOf(CommonException.class)
					.extracting("code")
					.isEqualTo("E240001");
		}
	}

	// ========== updateStat 테스트 ==========

	@Nested
	@DisplayName("updateStat 테스트")
	class UpdateStatTest {

		@Test
		@DisplayName("수정 성공 - 광고비 재등록")
		void updateStat_광고비재등록_성공() {
			// given
			Long id = 1L;
			UpdateNewStatisticsReq req = buildUpdateReq();

			when(newStatisticsMapper.selectStatDetail(id))
					.thenReturn(buildDetailData());

			doAnswer(invocation -> {
				invocation.getArgument(0, NewStatisticsAd.class)
						.setNewStatisticsAdId(200L);
				return null;
			}).when(newStatisticsMapper)
					.insertNewStatisticsAd(any(NewStatisticsAd.class));

			// when
			newStatisticsService.updateStat(id, req);

			// then
			verify(newStatisticsMapper).selectStatDetail(id);

			ArgumentCaptor<NewStatistics> captor =
					ArgumentCaptor.forClass(NewStatistics.class);
			verify(newStatisticsMapper).updateNewStatistics(captor.capture());
			assertThat(captor.getValue().getNewStatisticsId()).isEqualTo(1L);
			assertThat(captor.getValue().getLabor1()).isEqualTo(150000L);
			assertThat(captor.getValue().getRentExpense()).isEqualTo(600000L);

			// 기존 광고비 삭제 (sub -> ad 순서)
			verify(newStatisticsMapper)
					.deleteNewStatisticsAdSubByStatisticsId(id);
			verify(newStatisticsMapper)
					.deleteNewStatisticsAdByStatisticsId(id);

			// 새 광고비 재등록
			verify(newStatisticsMapper).insertNewStatisticsAd(any());
			verify(newStatisticsMapper).insertNewStatisticsAdSub(any());
		}

		@Test
		@DisplayName("수정 성공 - 광고비 없는 경우")
		void updateStat_광고비없음_성공() {
			// given
			Long id = 1L;
			UpdateNewStatisticsReq req = UpdateNewStatisticsReq.builder()
					.labor1(150000L)
					.adList(null)
					.build();

			when(newStatisticsMapper.selectStatDetail(id))
					.thenReturn(buildDetailData());

			// when
			newStatisticsService.updateStat(id, req);

			// then
			verify(newStatisticsMapper).updateNewStatistics(any());
			verify(newStatisticsMapper)
					.deleteNewStatisticsAdSubByStatisticsId(id);
			verify(newStatisticsMapper)
					.deleteNewStatisticsAdByStatisticsId(id);
			verify(newStatisticsMapper, never())
					.insertNewStatisticsAd(any());
		}

		@Test
		@DisplayName("수정 실패 - 데이터 없음")
		void updateStat_데이터없음_예외() {
			// given
			Long id = 999L;
			UpdateNewStatisticsReq req = buildUpdateReq();
			when(newStatisticsMapper.selectStatDetail(id)).thenReturn(null);

			// when & then
			assertThatThrownBy(() -> newStatisticsService.updateStat(id, req))
					.isInstanceOf(CommonException.class)
					.extracting("code")
					.isEqualTo("E240001");

			verify(newStatisticsMapper, never())
					.updateNewStatistics(any());
			verify(newStatisticsMapper, never())
					.deleteNewStatisticsAdSubByStatisticsId(any());
			verify(newStatisticsMapper, never())
					.deleteNewStatisticsAdByStatisticsId(any());
		}
	}

	// ========== deleteStat 테스트 ==========

	@Nested
	@DisplayName("deleteStat 테스트")
	class DeleteStatTest {

		@Test
		@DisplayName("삭제 성공 - 논리 삭제 + 자식 물리 삭제")
		void deleteStat_성공() {
			// given
			Long id = 1L;
			when(newStatisticsMapper.selectStatDetail(id))
					.thenReturn(buildDetailData());

			// when
			newStatisticsService.deleteStat(id);

			// then
			verify(newStatisticsMapper).selectStatDetail(id);
			verify(newStatisticsMapper)
					.deleteNewStatisticsAdSubByStatisticsId(id);
			verify(newStatisticsMapper)
					.deleteNewStatisticsAdByStatisticsId(id);
			verify(newStatisticsMapper).deleteNewStatistics(id);
		}

		@Test
		@DisplayName("삭제 실패 - 데이터 없음")
		void deleteStat_데이터없음_예외() {
			// given
			Long id = 999L;
			when(newStatisticsMapper.selectStatDetail(id)).thenReturn(null);

			// when & then
			assertThatThrownBy(() -> newStatisticsService.deleteStat(id))
					.isInstanceOf(CommonException.class)
					.extracting("code")
					.isEqualTo("E240001");

			verify(newStatisticsMapper, never())
					.deleteNewStatisticsAdSubByStatisticsId(any());
			verify(newStatisticsMapper, never())
					.deleteNewStatisticsAdByStatisticsId(any());
			verify(newStatisticsMapper, never())
					.deleteNewStatistics(any());
		}
	}
}
