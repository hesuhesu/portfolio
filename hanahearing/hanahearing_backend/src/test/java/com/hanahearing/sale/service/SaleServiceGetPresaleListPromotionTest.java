package com.hanahearing.sale.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;

import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.User;
import com.hanahearing.filemanagement.Service.CommonFileService;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.franchise.service.FranchiseService;
import com.hanahearing.incoming.mapper.IncomingMapper;
import com.hanahearing.inventory.mapper.InventoryMapper;
import com.hanahearing.inventory.service.InventoryService;
import com.hanahearing.product.mapper.ProductMapper;
import com.hanahearing.returns.service.ReturnsService;
import com.hanahearing.sale.dto.model.PresaleItemData;
import com.hanahearing.sale.dto.response.GetPresaleListRes;
import com.hanahearing.sale.mapper.SaleMapper;
import com.hanahearing.sms.SmsUtil;
import com.hanahearing.sms.scheduled.service.SmsScheduledService;
import com.hanahearing.user.mapper.UserMapper;
import com.hanahearing.user.service.UserService;
import com.hanahearing.van.service.RequestPaymentService;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/**
 * getPresaleList 내 FranchisePriceStrategy + PromotionPriceApplicator 단가 반영.
 * (서비스 전체 스프링 컨텍스트 없이 Mapper만 목 처리)
 */
@ExtendWith(MockitoExtension.class)
class SaleServiceGetPresaleListPromotionTest {

	@Mock
	private ProductMapper productMapper;
	@Mock
	private SaleMapper saleMapper;
	@Mock
	private UserMapper userMapper;
	@Mock
	private RequestPaymentService requestPaymentService;
	@Mock
	private CustomerService customerService;
	@Mock
	private FranchiseService franchiseService;
	@Mock
	private CommonFileService commonFileService;
	@Mock
	private ReturnsService returnsService;
	@Mock
	private InventoryService inventoryService;
	@Mock
	private UserService userService;
	@Mock
	private SmsScheduledService smsScheduledService;
	@Mock
	private FranchiseMapper franchiseMapper;
	@Mock
	private SmsUtil smsUtil;
	@Mock
	private InventoryMapper inventoryMapper;
	@Mock
	private IncomingMapper incomingMapper;

	@InjectMocks
	private SaleService saleService;

	private User userWithFranchise(int franchiseId) {
		return User.builder()
				.userId(1)
				.franchiseIds(List.of(franchiseId))
				.build();
	}

	private Franchise franchiseCode(String code) {
		return Franchise.builder().franchiseId(1).franchiseCode(code).build();
	}

	private PresaleItemData basePresaleG() {
		return PresaleItemData.builder()
				.saleDetailId(1L)
				.productId(100L)
				.hqPrice(10_000L)
				.franchisePrice(5_000L)
				.newFranchisePrice(4_000L)
				.specialPrice1(3_000L)
				.specialPrice2(2_000L)
				.phPrice(6_000L)
				.promotionPrice(1_111L)
				.isPromotion(true)
				.promotionStartDate(null)
				.promotionEndDate(null)
				.build();
	}

	@Test
	@DisplayName("G등급 + 프로모션·기간 무제한 → productPrice는 프로모션가")
	void gTier_usesPromotionWhenUnbounded() {
		int franchiseId = 42;
		List<PresaleItemData> list = new ArrayList<>(List.of(basePresaleG()));
		when(franchiseMapper.getFranchiseDetail(franchiseId)).thenReturn(franchiseCode("G"));
		when(saleMapper.getPresaleList(
				eq(franchiseId), anyString(), anyString(), anyList(), anyInt(), anyInt()))
				.thenReturn(list);
		when(saleMapper.getPresaleCount(eq(franchiseId), anyString(), anyString(), anyList()))
				.thenReturn(1);

		GetPresaleListRes res = saleService.getPresaleList(
				userWithFranchise(franchiseId),
				franchiseId,
				"",
				"",
				List.of(),
				1,
				10);

		assertThat(res.getData()).hasSize(1);
		assertThat(res.getData().get(0).getProductPrice()).isEqualTo(1_111L);
	}

	@Test
	@DisplayName("G등급 + 프로모션 종료일이 어제면 → 등급가(franchisePrice)")
	void gTier_outOfPeriod_usesTier() {
		int franchiseId = 42;
		PresaleItemData item = basePresaleG();
		item.setPromotionEndDate(LocalDate.now().minusDays(1));
		List<PresaleItemData> list = new ArrayList<>(List.of(item));
		when(franchiseMapper.getFranchiseDetail(franchiseId)).thenReturn(franchiseCode("G"));
		when(saleMapper.getPresaleList(
				eq(franchiseId), anyString(), anyString(), anyList(), anyInt(), anyInt()))
				.thenReturn(list);
		when(saleMapper.getPresaleCount(eq(franchiseId), anyString(), anyString(), anyList()))
				.thenReturn(1);

		GetPresaleListRes res = saleService.getPresaleList(
				userWithFranchise(franchiseId),
				franchiseId,
				"",
				"",
				List.of(),
				1,
				10);

		assertThat(res.getData().get(0).getProductPrice()).isEqualTo(5_000L);
	}

	@Test
	@DisplayName("HH본부 + 프로모션 플래그여도 → 본부가(hqPrice)")
	void hh_alwaysHqTier() {
		int franchiseId = 99;
		PresaleItemData item = basePresaleG();
		List<PresaleItemData> list = new ArrayList<>(List.of(item));
		when(franchiseMapper.getFranchiseDetail(franchiseId)).thenReturn(franchiseCode("HH"));
		when(saleMapper.getPresaleList(
				eq(franchiseId), anyString(), anyString(), anyList(), anyInt(), anyInt()))
				.thenReturn(list);
		when(saleMapper.getPresaleCount(eq(franchiseId), anyString(), anyString(), anyList()))
				.thenReturn(1);

		GetPresaleListRes res = saleService.getPresaleList(
				userWithFranchise(franchiseId),
				franchiseId,
				"",
				"",
				List.of(),
				1,
				10);

		assertThat(res.getData().get(0).getProductPrice()).isEqualTo(10_000L);
	}

	@Test
	@DisplayName("isPromotion null → 등급가(구 삼항 !null NPE 방지 경로)")
	void promotionNull_usesTier() {
		int franchiseId = 7;
		PresaleItemData item = basePresaleG();
		item.setIsPromotion(null);
		List<PresaleItemData> list = new ArrayList<>(List.of(item));
		when(franchiseMapper.getFranchiseDetail(franchiseId)).thenReturn(franchiseCode("G"));
		when(saleMapper.getPresaleList(
				eq(franchiseId), anyString(), anyString(), anyList(), anyInt(), anyInt()))
				.thenReturn(list);
		when(saleMapper.getPresaleCount(eq(franchiseId), anyString(), anyString(), anyList()))
				.thenReturn(1);

		GetPresaleListRes res = saleService.getPresaleList(
				userWithFranchise(franchiseId),
				franchiseId,
				"",
				"",
				List.of(),
				1,
				10);

		assertThat(res.getData().get(0).getProductPrice()).isEqualTo(5_000L);
	}
}
