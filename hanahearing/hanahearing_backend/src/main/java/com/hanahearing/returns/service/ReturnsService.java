package com.hanahearing.returns.service;

import com.hanahearing.account.deposit.service.DepositService;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.alert.service.AlertService;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.HqInvoice;
import com.hanahearing.domain.Inventory;
import com.hanahearing.domain.OrdersItem;
import com.hanahearing.domain.Purchase;
import com.hanahearing.domain.SalesPurchaseHistory;
import com.hanahearing.domain.TradeStatement;
import com.hanahearing.domain.User;
import com.hanahearing.domain.enums.PurchaseType;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.experience.dto.model.ExperienceDetailData;
import com.hanahearing.experience.mapper.ExperienceMapper;
import com.hanahearing.franchise.service.FranchiseService;
import com.hanahearing.hqinvoice.mapper.HqInvoiceMapper;
import com.hanahearing.hqprocesshistory.service.HqProcessHistoryService;
import com.hanahearing.inventory.mapper.InventoryMapper;
import com.hanahearing.inventory.service.InventoryService;
import com.hanahearing.orders.mapper.ManufacturerOrderMapper;
import com.hanahearing.orders.mapper.OrdersMapper;
import com.hanahearing.product.dto.ProductDetailData;
import com.hanahearing.product.mapper.ProductMapper;
import com.hanahearing.purchase.mapper.PurchaseMapper;
import com.hanahearing.purchase.mapper.SalesPurchaseHistoryMapper;
import com.hanahearing.returns.dto.model.InsertReturnsItemData;
import com.hanahearing.returns.dto.model.ReturnsData;
import com.hanahearing.returns.dto.model.ReturnsDetailItemData;
import com.hanahearing.returns.dto.request.GetReturnsReq;
import com.hanahearing.returns.dto.request.InsertReturnsReq;
import com.hanahearing.returns.dto.request.UpdateReturnsReq;
import com.hanahearing.returns.dto.response.GetReturnsDetailRes;
import com.hanahearing.returns.dto.response.GetReturnsRes;
import com.hanahearing.returns.mapper.ReturnsMapper;
import com.hanahearing.sale.dto.model.SaleDetailData;
import com.hanahearing.sale.dto.response.GetSaleDetailRes;
import com.hanahearing.sale.mapper.SaleMapper;
import com.hanahearing.tradestatement.service.TradeStatementService;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class ReturnsService {

	private final ReturnsMapper returnsMapper;
	private final SaleMapper saleMapper;
	private final ExperienceMapper experienceMapper;
	private final ProductMapper productMapper;
	private final OrdersMapper ordersMapper;
	private final InventoryService inventoryService;
	private final AlertService alertService;
	private final DepositService depositService;
	private final FranchiseService franchiseService;
	private final HqProcessHistoryService hqProcessHistoryService;
	private final TradeStatementService tradeStatementService;
	private final HqInvoiceMapper hqInvoiceMapper;
	private final InventoryMapper inventoryMapper;
	private final PurchaseMapper purchaseMapper;
	private final SalesPurchaseHistoryMapper salesPurchaseHistoryMapper;
	private final ManufacturerOrderMapper manufacturerOrderMapper;

	@Transactional
	public Long insertReturns(User user, InsertReturnsReq req) {
		// 반품 항목 없을 시 throw
		if (req.getReturnsItemData() == null || req.getReturnsItemData().isEmpty()) {
			throw new CommonException(ExceptionCode.RETURNS_FAILED_INSERT_BY_NO_ITEMS);
		}

		// 재고 상태 검증: 이미 반품대기(4) 또는 반품완료(5)인 재고는 등록 거부
		// + 제조사가 이미 취소한 주문 상품이면 등록 거부
		req.getReturnsItemData().forEach(item -> {
			Inventory inv = inventoryMapper.getInventoryById(item.getInventoryId());
			if (inv != null && inv.getInventoryStatusSale() != null) {
				int status = inv.getInventoryStatusSale();
				if (status == 4 || status == 5 || status == 8) {
					if (status == 8) {
						throw new CommonException(ExceptionCode.INVENTORY_ALREADY_TRANSFERRED);
					}
					throw new CommonException(ExceptionCode.INVENTORY_ALREADY_IN_RETURNS);
				}
			}
			if (inv != null && inv.getOrdersItemId() != null) {
				if (Boolean.TRUE.equals(
						manufacturerOrderMapper.isOrdersItemManufacturerCanceled(inv.getOrdersItemId()))) {
					throw new CommonException(ExceptionCode.MANUFACTURER_ALREADY_CANCELED_ORDER);
				}
			}
		});

		// user 정보에서 담당자 세팅
		req.setManagerId(Long.valueOf(user.getUserId()));

		// 반품 본문 등록
		Long result = returnsMapper.insertReturns(req);
		if (result != 1) {
			throw new CommonException(ExceptionCode.RETURNS_FAILED_INSERT);
		}

		// 반품 품목 등록
		Long result2 = returnsMapper.insertReturnsItem(req);
		if (result2 != req.getReturnsItemData().size()) {
			throw new CommonException(ExceptionCode.RETURNS_FAILED_INSERT);
		}

		// 반품 품목들 반품 대기(4) 상태로 변경
		req.getReturnsItemData().forEach(item ->
				inventoryService.updateInventorySaleStatus(item.getInventoryId(), 4)
		);

		// 본부 사용자 전체에게 반품 알림 생성
		List<Integer> userList = alertService.getAlertTarget("R");
		alertService.createAlert(req.getReturnsId().intValue(), "R", "신규 반품 신청 등록", userList,
				Math.toIntExact(req.getFranchiseId()));

		return req.getReturnsId();
	}

	public GetReturnsDetailRes getReturnsDetail(Long returnsId) {
		GetReturnsDetailRes result = returnsMapper.getReturnsDetail(returnsId);

		// 조회 실패
		if (result == null) {
			throw new CommonException(ExceptionCode.RETURNS_FAILED_SEARCH_DETAIL);
		}

		// 판매 정보 있으면(공장 반품일 경우) 관련 데이터 삽입
		if (result.getReturnsDetailData().getSaleId() != null) {
			GetSaleDetailRes getSaleDetailRes =
					saleMapper.getSaleDetailBySaleId(result.getReturnsDetailData().getSaleId());

			if (getSaleDetailRes != null) {
				SaleDetailData basicData = getSaleDetailRes.getBasicData();

				result.getReturnsDetailData().setCustomerId(basicData.getCustomerId());

				String name =
						(basicData.getCustomerAlias() == null || basicData.getCustomerAlias().isBlank())
								? basicData.getCustomerName() : basicData.getCustomerAlias();
				result.getReturnsDetailData().setCustomerName(name);
				result.getReturnsDetailData().setSaleCode(basicData.getSaleCode());
				result.getReturnsDetailData().setSaleDate(basicData.getSaleDate());
			}
		}  else {
			ExperienceDetailData experienceDetailData = experienceMapper.getExperienceDetail(result.getReturnsDetailData().getExperienceId());

			if(experienceDetailData != null) {
				result.getReturnsDetailData().setCustomerId(experienceDetailData.getCustomerId());

				String name =
						(experienceDetailData.getCustomerAlias() == null
								|| experienceDetailData.getCustomerAlias().isBlank())
								? experienceDetailData.getCustomerName()
								: experienceDetailData.getCustomerAlias();
				result.getReturnsDetailData().setCustomerName(name);
				result.getReturnsDetailData().setSaleDate(
						String.valueOf(experienceDetailData.getExperienceStartAt()));
			}
		}

		// 반품 품목 별 상품 정보, 주문 정보 삽입
		if (result.getReturnsDetailItemList() != null && !result.getReturnsDetailItemList().isEmpty()) {
			result.getReturnsDetailItemList().forEach(x -> {
				x.setProductData(productMapper.findProductInfoByProductId(x.getProductId()));
				x.setOrdersData(ordersMapper.getOrdersData(x.getOrdersId(), null));
			});
		}

		return result;
	}

	/** 반품 목록 sortBy → SQL (화이트리스트) */
	private static final Map<String, String> RETURNS_LIST_SORT = Map.ofEntries(
			Map.entry("returnsAt", "r.returns_at"),
			Map.entry("returnsId", "r.returns_id"),
			Map.entry("franchiseName", ListSortUtils.text("f.center_name")),
			Map.entry("returnsType", "r.returns_type"),
			Map.entry("productName", ListSortUtils.text("MIN(p.product_name)")),
			Map.entry("count", "COUNT(*)"),
			Map.entry("amount", "SUM(COALESCE(oi.purchase_unit_price + oi.hearing_aid_royalty, 0))"),
			// 상태: 취소(0) < 처리완료(1) < 거절(2) < 승인(3) < 대기(4) 순서로 정렬
			Map.entry("returnsStatus",
					"CASE WHEN r.returns_cancel_at IS NOT NULL THEN 0"
					+ " WHEN r.returns_done_postpaid_at IS NOT NULL THEN 1"
					+ " WHEN r.returns_reject_at IS NOT NULL THEN 2"
					+ " WHEN r.returns_accept_at IS NOT NULL THEN 3"
					+ " ELSE 4 END"),
			// GROUP BY에 없으므로 집계 함수 사용
			Map.entry(
					"customerName",
					ListSortUtils.text(
							"MIN(COALESCE(NULLIF(TRIM(c.alias), ''), c.name))")));

	public GetReturnsRes getReturns(GetReturnsReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				RETURNS_LIST_SORT,
				"r.returns_id DESC, r.returns_at DESC"));
		List<ReturnsData> datas = returnsMapper.getReturns(req);

		if (datas != null && !datas.isEmpty()) {
			datas.forEach(d -> {
				GetSaleDetailRes getSaleDetailRes =
						saleMapper.getSaleDetailBySaleId(d.getSaleId());

				if (getSaleDetailRes != null) {
					SaleDetailData basicData = getSaleDetailRes.getBasicData();

					d.setCustomerId(basicData.getCustomerId());

					String name =
							(basicData.getCustomerAlias() == null || basicData.getCustomerAlias().isBlank())
									? basicData.getCustomerName() : basicData.getCustomerAlias();
					d.setCustomerName(name);
				} else {
					ExperienceDetailData experienceDetailData = experienceMapper.getExperienceDetail(d.getExperienceId());

					if(experienceDetailData != null){
					d.setCustomerId(experienceDetailData.getCustomerId());

					String name =
							(experienceDetailData.getCustomerAlias() == null || experienceDetailData.getCustomerAlias().isBlank())
									? experienceDetailData.getCustomerName() : experienceDetailData.getCustomerAlias();
					d.setCustomerName(name);
					}
				}
			});
		}

		Long total = returnsMapper.getReturnsCount(req);

		return GetReturnsRes.builder()
				.datas(datas)
				.total(total)
				.build();
	}

	@Transactional
	public String updateReturnsStatus(User user, UpdateReturnsReq req) {
		int newStatus = req.getNewStatus().intValue();
		req.setHandlerId(user.getUserId());

		Long result = returnsMapper.updateReturnsStatus(req);
		boolean flag = result != req.getReturnsIdList().size();

		switch (newStatus) {
			case 1:
				if (flag) {
					throw new CommonException(ExceptionCode.RETURNS_FAILED_ACCEPT);
				}

				return "승인되었습니다.";
			case 2:
				if (flag) {
					throw new CommonException(ExceptionCode.RETURNS_FAILED_REJECT);
				}

				// 반품 거절 시 해당 반품 건의 반품 품목들 판매 대기(1) 상태로 변경
				req.getReturnsIdList().forEach(returnsId -> {
					GetReturnsDetailRes res = getReturnsDetail(returnsId);

					res.getReturnsDetailItemList().forEach(item -> {
						inventoryService.updateInventorySaleStatus(item.getInventoryId(), 1);
					});
				});

				return "거절되었습니다.";
			case 3:
				if (flag) {
					throw new CommonException(ExceptionCode.RETURNS_FAILED_DONE);
				}

				// 반품 처리 완료 시 부가 작업: 본부처리내역·거래명세서·매입 차감·예치금 환불·재고 상태 변경
				req.getReturnsIdList().forEach(returnsId -> {
					GetReturnsDetailRes res = getReturnsDetail(returnsId);
					res.setUserId(Long.valueOf(user.getUserId()));

					// 본부처리내역
					hqProcessHistoryService.toHqProcessHistory(
							Math.toIntExact(res.getReturnsDetailData().getFranchiseId()), "2",
							user.getUserId(),
							res.getReturnsId());

					// 거래명세서 수정 (반품 처리 완료 시 진행)
					adjustTradeStatementForReturnsCompletion(res);

					// 반품 건당 purchase(음수) + sales_purchase_history(음수) INSERT
					insertPurchaseAndHistoryForReturn(res, user.getUserId());

					// 예치금 환불
					processRefundDeposit(res, user.getUserId(), returnsId);

					// 재고 상태 반품완료(5)로 변경
					res.getReturnsDetailItemList().forEach(item -> {
						inventoryService.updateInventorySaleStatus(item.getInventoryId(), 5);
					});
				});

				return "처리 완료되었습니다.";
			case 4:
				if (flag) {
					throw new CommonException(ExceptionCode.RETURNS_FAILED_CANCEL);
				}

				// 반품 취소 시 해당 반품 건의 반품 품목들 판매 대기(1) 상태로 변경
				req.getReturnsIdList().forEach(returnsId -> {
					GetReturnsDetailRes res = getReturnsDetail(returnsId);
					res.getReturnsDetailItemList().forEach(item -> {
						inventoryService.updateInventorySaleStatus(item.getInventoryId(), 1);

						// 클리어해서 재고로 돌리기
						inventoryService.clearIncomingId(item.getInventoryId());
					});
				});

				return "취소되었습니다.";
			case 5:
				if (flag) {
					throw new CommonException(ExceptionCode.RETURNS_FAILED_CANCEL_ACCEPT);
				}

				return "취소되었습니다.";
			default:
				throw new CommonException(ExceptionCode.RETURNS_FAILED_CHANGE_STATUS);
		}
	}

	public ReturnsDetailItemData getReturnsInventory(Long inventoryId) {
		ReturnsDetailItemData result = returnsMapper.getReturnsInventory(inventoryId);

		result.setProductData(productMapper.findProductInfoByProductId(result.getProductId()));
		result.setOrdersData(ordersMapper.getOrdersData(result.getOrdersId(), null));

		return result;
	}

	private boolean isEarmold(ReturnsDetailItemData item) {
		ProductDetailData product = item.getProductData();
		if (product == null) {
			return false;
		}
		if (product.getCategoryId() != null && product.getCategoryId() == 5) {
			return true;
		}
		if (product.getHearingAidTypeKor() != null && product.getHearingAidTypeKor().contains("이어몰드")) {
			return true;
		}
		return false;
	}

	private static String toTaxCode(String taxType) {
		// null/blank → 기본 과세 "1"
		if (taxType == null || taxType.isBlank()) {
			return "1";
		}
		// 이미 "1"/"2" 코드면 그대로 사용
		if ("1".equals(taxType) || "2".equals(taxType)) {
			return taxType;
		}
		// 혹시 "TAXED"/"ZERO" 등 문자열이면 매핑
		String t = taxType.trim().toUpperCase();
		if ("T".equals(t) || "과세".equals(t)) {
			return "1";
		}
		if ("Z".equals(t) || "영세".equals(t)) {
			return "2";
		}
		return "1"; // 디폴트 과세
	}

	/**
	 * 주문 라인이 없는 반품 품목(ordersItemId null)은 거래명세/청구 조정의 대상이 아니다.
	 * groupingBy는 null 키에서 NPE가 나므로, 조정 전에 반드시 분리한다.
	 * 반품 상태·재고 상태·매입 차감·예치금은 이 메서드 밖(호출부)에서 그대로 진행된다.
	 *
	 * @param items 반품 품목 목록
	 * @param context 로그용 구분(일반/이어몰드)
	 */
	private void logSkippedTradeStatementWithoutOrdersItem(
			List<ReturnsDetailItemData> items, String context) {
		if (items == null || items.isEmpty()) {
			return;
		}
		for (ReturnsDetailItemData item : items) {
			log.warn(
					"주문 라인이 없어 거래명세 조정을 생략합니다. context: {}, inventoryId: {}, returnsItemId: {}",
					context, item.getInventoryId(), item.getReturnsItemId());
		}
	}

	/**
	 * 반품 처리 완료 시 거래명세서 조정 - 일반 주문품목과 이어몰드를 구분하여 처리
	 *
	 * @param res 반품 상세 정보
	 */
	private void adjustTradeStatementForReturnsCompletion(GetReturnsDetailRes res) {
		Long franchiseId = res.getReturnsDetailData().getFranchiseId();
		LocalDate returnDate = LocalDate.now();

		List<ReturnsDetailItemData> itemList = res.getReturnsDetailItemList();
		if (itemList == null || itemList.isEmpty()) {
			return;
		}

		// 1) 반품 품목들을 ordersItemId 단위로 그룹핑 (이어몰드 제외)
		// ordersItemId가 없는 재고(수기 입고 등)는 grouping/주문조회를 하지 않고 조정만 생략한다.
		List<ReturnsDetailItemData> regularItems = itemList.stream()
				.filter(item -> !isEarmold(item))
				.toList();
		logSkippedTradeStatementWithoutOrdersItem(
				regularItems.stream()
						.filter(item -> item.getOrdersItemId() == null)
						.collect(Collectors.toList()),
				"일반");
		Map<Long, List<ReturnsDetailItemData>> groupedByOrderItem =
				regularItems.stream()
						.filter(item -> item.getOrdersItemId() != null)
						.collect(Collectors.groupingBy(ReturnsDetailItemData::getOrdersItemId));

		// 2) 일반 주문품목 처리
		for (Map.Entry<Long, List<ReturnsDetailItemData>> entry : groupedByOrderItem.entrySet()) {
			Long ordersItemId = entry.getKey();
			List<ReturnsDetailItemData> cancelItems = entry.getValue();

			// 원래 주문항목 정보. 키가 null이 아니므로 조회한다.
			OrdersItem ordersItem = ordersMapper.getOrdersItemById(ordersItemId);
			if (ordersItem == null) {
				log.warn("주문 품목을 찾을 수 없어 거래명세 조정을 생략합니다. ordersItemId: {}", ordersItemId);
				continue;
			}
			int cancelQty = cancelItems.size();
			long unitPrice = ordersItem.getPurchaseUnitPrice();
			String taxCode = toTaxCode(ordersItem.getTaxType());
			String desc = "주문코드 " + ordersItem.getOrderCode() + " 반품";

			LocalDate orderDate = ordersItem.getCreatedAt().toLocalDate();

			// 원본월 발행 → 반품월(또는 이월월)에 -원본 + 남은수량
			TradeStatement targetHeader = tradeStatementService.ensureHeaderLocked(franchiseId,
					returnDate);
			if ("Y".equals(targetHeader.getIssuedFlag())) {
				returnDate = tradeStatementService.nextUnissuedMonth(franchiseId, returnDate);
			}

			tradeStatementService.addCancelAdjustment(
					franchiseId,
					returnDate,
					orderDate,
					"1",
					ordersItem.getOrdersId(),
					ordersItemId,
					taxCode,
					cancelQty,
					unitPrice,
					ordersItem.getHearingAidRoyalty(),
					desc
			);
		}

		// 3) 이어몰드(청구서) 처리 - 반품 품목들을 ordersItemId 단위로 그룹핑 (이어몰드만)
		// 이어몰드도 주문 라인이 없으면 청구/명세 조정을 하지 않는다. groupingBy null 키 NPE 방지.
		List<ReturnsDetailItemData> earmoldItems = itemList.stream()
				.filter(this::isEarmold)
				.collect(Collectors.toList());
		logSkippedTradeStatementWithoutOrdersItem(
				earmoldItems.stream()
						.filter(item -> item.getOrdersItemId() == null)
						.collect(Collectors.toList()),
				"이어몰드");
		Map<Long, List<ReturnsDetailItemData>> groupedByOrderEarmoldItem =
				earmoldItems.stream()
						.filter(item -> item.getOrdersItemId() != null)
						.collect(Collectors.groupingBy(ReturnsDetailItemData::getOrdersItemId));

		for (Map.Entry<Long, List<ReturnsDetailItemData>> entry : groupedByOrderEarmoldItem.entrySet()) {
			Long ordersItemId = entry.getKey();
			List<ReturnsDetailItemData> cancelItems = entry.getValue();

			// 원래 주문항목 정보
			OrdersItem ordersItem = ordersMapper.getOrdersItemById(ordersItemId);
			if (ordersItem == null) {
				log.warn("이어몰드 주문 품목을 찾을 수 없어 청구/거래명세 조정을 생략합니다. ordersItemId: {}",
						ordersItemId);
				continue;
			}

			// 이어몰드는 ordersId 단위로 HQ 청구 생성되어 있음
			List<HqInvoice> hqInvoiceList = hqInvoiceMapper.findHqInvoiceByOrdersId(
					ordersItem.getOrdersId());
			if (hqInvoiceList.isEmpty() || hqInvoiceList == null) {
				throw new CommonException(ExceptionCode.NOT_FOUND_HQ_INVOICE,
						"반품 처리할 이어몰드 청구를 찾을 수 없습니다.");
			}

			// 청구 중 현재 ordersItem과 매칭되는 청구 건 찾기
			HqInvoice hqInvoice = hqInvoiceList.stream()
					.filter(h -> Objects.equals(ordersItem.getOrdersItemId(), h.getOrdersItemId()))
					.findFirst()
					.orElseThrow(() -> new CommonException(
							ExceptionCode.NOT_FOUND_HQ_INVOICE,
							"반품 처리할 이어몰드 청구를 찾을 수 없습니다."
					));

			int cancelQty = cancelItems.size();
			long unitPrice = hqInvoice.getAmount() / hqInvoice.getQuantity();
			String taxCode = toTaxCode(ordersItem.getTaxType());
			String desc = "주문코드 " + ordersItem.getOrderCode() + " 반품";

			LocalDate orderDate = ordersItem.getCreatedAt().toLocalDate();

			LocalDate tradeStatementDate = returnDate;
			TradeStatement targetHeader = tradeStatementService.ensureHeaderLocked(franchiseId,
					returnDate);
			if ("Y".equals(targetHeader.getIssuedFlag())) {
				tradeStatementDate = tradeStatementService.nextUnissuedMonth(franchiseId, returnDate);
			}

			// 청구 건 조정
			HqInvoice inv = HqInvoice.builder()
					.franchiseId(hqInvoice.getFranchiseId())
					.type(hqInvoice.getType())
					.brand(hqInvoice.getBrand())
					.content(hqInvoice.getContent())
					.quantity(cancelQty)
					.amount(-(unitPrice * cancelQty))
					.invoiceDate(returnDate)
					.issuedFlag(false)
					.paidFlag(false)
					.remark(desc)
					.ordersId(ordersItem.getOrdersId())
					.taxType(hqInvoice.getTaxType())
					.managerId(Math.toIntExact(res.getUserId()))
					.ordersItemId(ordersItemId)
					.build();

			hqInvoiceMapper.insertHqInvoice(inv);
			Integer newHqInvoiceId = inv.getHqInvoiceId();

			// 명세서 조정
			tradeStatementService.addCancelAdjustment(
					franchiseId,
					tradeStatementDate,
					orderDate,
					"2",
					Long.valueOf(newHqInvoiceId),
					null,
					taxCode,
					cancelQty,
					unitPrice,
					ordersItem.getHearingAidRoyalty(),
					desc
			);
		}
	}

	/**
	 * 반품 처리 완료 시, 해당 반품 건당 purchase 1건(금액 음수) + sales_purchase_history 1건(금액 음수) INSERT. 부분/전체 반품 구분
	 * 없이 반품한 품목 금액 합만큼 매입에서 차감된다.
	 *
	 * @param res          반품 상세 정보
	 * @param registeredBy 등록자(처리자) ID
	 */
	private void insertPurchaseAndHistoryForReturn(GetReturnsDetailRes res, Integer registeredBy) {
		if (res.getReturnsDetailItemList() == null || res.getReturnsDetailItemList().isEmpty()) {
			return;
		}
		long sum = res.getReturnsDetailItemList().stream()
				.mapToLong(item ->
						(item.getOrdersItemPurchaseUnitPrice() != null ? item.getOrdersItemPurchaseUnitPrice()
								: 0L)
								+ (item.getHearingAidRoyalty() != null ? item.getHearingAidRoyalty().longValue()
								: 0L))
				.sum();
		long totalAmount = -sum;

		List<ReturnsDetailItemData> itemList = res.getReturnsDetailItemList();
		String productNames = itemList.stream()
				.map(this::formatProductNameWithSerial)
				.filter(name -> !name.isEmpty())
				.collect(Collectors.joining(","));
		String firstProduct = itemList.isEmpty() ? "" : formatProductNameWithSerial(itemList.get(0));
		int size = itemList.size() - 1;
		String purchaseNameStr = size > 0
				? Optional.ofNullable(firstProduct).orElse("") + "외 " + size + "건"
				: Optional.ofNullable(firstProduct).orElse("");

		Purchase purchase = Purchase.builder()
				.franchiseId(res.getReturnsDetailData().getFranchiseId().intValue())
				.purchaseName(purchaseNameStr)
				.purchaseType(PurchaseType.상품.getCode())
				.content(productNames)
				.totalAmount(totalAmount)
				.occurredAt(LocalDate.now())
				.registeredBy(registeredBy)
				.ordersId(null)
				.returnsId(res.getReturnsId())
				.build();
		purchaseMapper.insert(purchase);

		SalesPurchaseHistory history = SalesPurchaseHistory.builder()
				.franchiseId(purchase.getFranchiseId())
				.type(1)
				.details(PurchaseType.상품.getLabel())
				.content(productNames)
				.refTableName("purchase")
				.refTablePk(purchase.getPurchaseId())
				.totalAmount(totalAmount)
				.occurredAt(purchase.getOccurredAt())
				.registeredBy(registeredBy)
				.build();
		salesPurchaseHistoryMapper.insert(history);
		log.info("반품 처리 완료로 매입 차감 행 INSERT - returnsId: {}, purchaseId: {}, totalAmount: {}",
				res.getReturnsId(), purchase.getPurchaseId(), totalAmount);
	}

	/**
	 * 반품 품목 표시용: productName(serialNumber), serialNumber 없으면 productName만
	 */
	private String formatProductNameWithSerial(ReturnsDetailItemData item) {
		String name = item.getProductData() != null && item.getProductData().getProductName() != null
				? item.getProductData().getProductName()
				: "";
		if (name.isEmpty()) {
			return "";
		}
		return (item.getSerialNumber() != null && !item.getSerialNumber().isBlank())
				? name + "(" + item.getSerialNumber() + ")"
				: name;
	}

	/**
	 * 반품 처리 완료 시 예치금 환불
	 *
	 * @param res       반품 상세 정보
	 * @param handlerId 처리자 ID
	 * @param returnsId 반품 ID
	 */
	private void processRefundDeposit(GetReturnsDetailRes res, Integer handlerId, Long returnsId) {
		int franchiseId = res.getReturnsDetailData().getFranchiseId().intValue();

		// 직영점(hh) 여부 확인
		Franchise franchise = franchiseService.getFranchiseDetail(franchiseId);
		if (franchise == null) {
			throw new CommonException(ExceptionCode.NO_FRANCHISE_DATA);
		}
		boolean isHQ = "hh".equalsIgnoreCase(franchise.getFranchiseCode());

		Long transferAmount = res.getReturnsDetailItemList().stream()
				.mapToLong(item ->
						(item.getOrdersItemPurchaseUnitPrice() != null
								? item.getOrdersItemPurchaseUnitPrice() : 0L)
								+ (item.getHearingAidRoyalty() != null
								? item.getHearingAidRoyalty() : 0L
						))
				.sum();

		// 직영점은 주문 시 예치금을 차감하지 않으므로 환불도 건너뜀
		if (!isHQ) {
			depositService.addRefundDeposit(
					franchiseId,
					transferAmount,
					handlerId,
					returnsId
			);
			log.info("예치금 환불 완료 - franchiseId: {}, returnsId: {}, amount: {}",
					franchiseId, returnsId, transferAmount);
		} else {
			log.info("직영점(hh) 프리패스: 예치금 환불 건너뜀 - franchiseId: {}, returnsId: {}, amount: {}",
					franchiseId, returnsId, transferAmount);
		}
	}

	@Transactional(readOnly = true)
	public boolean hasActiveReturnsByOrdersItemId(Long ordersItemId) {
		return returnsMapper.findActiveReturnsByOrdersItemId(ordersItemId) != null;
	}

	/**
	 * 제조사 주문 취소 시 자동 반품 처리 - 반품 등록 → 승인 → 처리완료까지 하나의 트랜잭션에서 처리
	 *
	 * @param ordersItemId       주문 상품 ID
	 * @param franchiseId        가맹점 ID
	 * @param manufacturerUserId 제조사 사용자 ID
	 * @param cancelReason       제조사가 입력한 취소 사유
	 * @return 반품 ID
	 */
	@Transactional
	public Long processManufacturerCancellationReturns(
			Long ordersItemId,
			Long franchiseId,
			Integer manufacturerUserId,
			String cancelReason) {

		log.info("제조사 취소 반품 처리 시작 - ordersItemId: {}, franchiseId: {}, manufacturerUserId: {}",
				ordersItemId, franchiseId, manufacturerUserId);

		// 이미 해당 ordersItemId에 대해 진행 중인 반품이 있으면 스킵
		Long existingReturnsId = returnsMapper.findActiveReturnsByOrdersItemId(ordersItemId);
		if (existingReturnsId != null) {
			log.warn("이미 반품 진행 중 - ordersItemId: {}, returnsId: {}", ordersItemId, existingReturnsId);
			return null;
		}

		// 1. 주문 상품의 재고 목록 조회
		List<Inventory> inventories = inventoryMapper.findInventoriesByOrdersItemId(ordersItemId);

		if (inventories == null || inventories.isEmpty()) {
			log.warn("제조사 취소 반품 대상 재고 없음 - ordersItemId: {}", ordersItemId);
			return null;
		}

		// 2. 반품 등록 (returnsType="M" - 제조사 취소 전용)
		InsertReturnsReq returnsReq = new InsertReturnsReq();
		returnsReq.setFranchiseId(franchiseId);
		returnsReq.setReturnsType("M"); // 제조사 취소 전용 타입
		returnsReq.setManagerId(Long.valueOf(manufacturerUserId));

		// 반품 품목 리스트 생성 (제조사 입력 취소 사유를 remark에 사용)
		String remark = (cancelReason != null && !cancelReason.isBlank())
				? cancelReason.trim()
				: "";
		List<InsertReturnsItemData> returnsItems = inventories.stream()
				.map(inventory -> {
					InsertReturnsItemData item = new InsertReturnsItemData();
					item.setInventoryId(inventory.getInventoryId().longValue());
					item.setRemark(remark);
					return item;
				})
				.collect(Collectors.toList());

		returnsReq.setReturnsItemData(returnsItems);

		// 반품 본문 등록
		Long result = returnsMapper.insertReturns(returnsReq);
		if (result != 1) {
			throw new CommonException(ExceptionCode.RETURNS_FAILED_INSERT);
		}

		Long returnsId = returnsReq.getReturnsId();

		// 반품 품목 등록
		Long result2 = returnsMapper.insertReturnsItem(returnsReq);
		if (result2 != returnsItems.size()) {
			throw new CommonException(ExceptionCode.RETURNS_FAILED_INSERT);
		}

		log.info("제조사 취소 반품 등록 완료 - returnsId: {}", returnsId);

		// 3. 즉시 승인 (status=1)
		UpdateReturnsReq acceptReq = new UpdateReturnsReq();
		acceptReq.setReturnsIdList(List.of(returnsId));
		acceptReq.setNewStatus(1L);
		acceptReq.setHandlerId(manufacturerUserId);
		returnsMapper.updateReturnsStatus(acceptReq);

		log.info("제조사 취소 반품 승인 완료 - returnsId: {}", returnsId);

		// 4. 즉시 처리완료 (status=3)
		GetReturnsDetailRes res = getReturnsDetail(returnsId);
		res.setUserId(Long.valueOf(manufacturerUserId));

		// 거래명세서 조정
		adjustTradeStatementForReturnsCompletion(res);

		// 반품 건당 purchase(음수) + sales_purchase_history(음수) INSERT
		insertPurchaseAndHistoryForReturn(res, manufacturerUserId);

		// 예치금 환불
		processRefundDeposit(res, manufacturerUserId, returnsId);

		// 재고 상태 변경 (반품 완료)
		res.getReturnsDetailItemList().forEach(item -> {
			inventoryService.updateInventorySaleStatus(item.getInventoryId(), 5);
		});

		// 선결제 재연결 (orders_item의 sale_detail_id 끊기)
		// → LEFT JOIN이 매칭되지 않음 → presale/list WHERE oi.orders_item_id IS NULL 충족
		reconnectCanceledInventoryToPresale(ordersItemId, returnsId, manufacturerUserId);

		// 반품 상태를 처리완료로 변경
		UpdateReturnsReq completeReq = new UpdateReturnsReq();
		completeReq.setReturnsIdList(List.of(returnsId));
		completeReq.setNewStatus(3L);
		completeReq.setHandlerId(manufacturerUserId);
		returnsMapper.updateReturnsStatus(completeReq);

		log.info("제조사 취소 반품 처리완료 - returnsId: {}", returnsId);

		return returnsId;
	}

	/**
	 * 제조사 취소로 인한 반품된 재고를 선결제 상품으로 재연결 - sale_detail.inventory_id를 NULL로 초기화하여 presale/list에서 조회 가능하도록
	 * 복원 - 사용자가 수동으로 새로운 주문을 등록 가능하도록 함
	 * <p>
	 * 시나리오: 1. 일반 주문 → 입고 → 판매 → 제조사 취소 : sale_detail.inventory_id NULL화 → presale 상태 복원 2. 선결제 → 주문
	 * → 입고 → 제조사 취소 : sale_detail.inventory_id NULL화 → presale 상태 복원 3. 선결제 → 주문 → 제조사 취소(입고 전) : 이미
	 * presale 상태이므로 재연결 불필요 (early return)
	 */
	@Transactional
	public void reconnectCanceledInventoryToPresale(
			Long ordersItemId,
			Long returnsId,
			Integer manufacturerUserId) {

		log.info("선결제 재연결 시작 - ordersItemId: {}, returnsId: {}", ordersItemId, returnsId);

		// 1. 반품된 재고 목록 조회
		List<Inventory> returnedInventories = inventoryMapper.findInventoriesByOrdersItemId(
				ordersItemId);

		// 1-1. 재고가 없으면 종료 (입고 전 취소, 이미 선결제 상태)
		if (returnedInventories == null || returnedInventories.isEmpty()) {
			log.info("입고 전 제조사 취소 - 이미 선결제 상태, 재연결 불필요, ordersItemId: {}", ordersItemId);
			return;
		}

		// 2. 각 재고가 sale_detail에 연결되어 있는지 확인
		for (Inventory inventory : returnedInventories) {
			Long saleDetailId = saleMapper.findSaleDetailIdByInventoryId(inventory.getInventoryId());

			if (saleDetailId == null) {
				log.info("재고가 판매에 연결되지 않음 - inventoryId: {}, ordersItemId: {}",
						inventory.getInventoryId(), ordersItemId);
				continue; // 판매에 연결 안 된 재고는 스킵
			}

			// 3. 중복 재연결 방지
			OrdersItem existingOrdersItem = ordersMapper.findOrdersItemBySaleDetailId(saleDetailId);

			if (existingOrdersItem != null &&
					!existingOrdersItem.getOrdersItemId().equals(ordersItemId)) {
				log.warn("이미 다른 주문에 재연결됨 - saleDetailId: {}, existingOrdersItemId: {}, newOrdersItemId: {}",
						saleDetailId, existingOrdersItem.getOrdersItemId(), ordersItemId);
				continue; // 이미 다른 주문에 재연결됨
			}

			// 4. sale_detail.inventory_id를 NULL로 초기화 (선결제 상태로 변경)
			// → presale/list에서 조회 가능 → 사용자가 직접 새로 주문 등록 가능
			saleMapper.clearSaleDetailInventoryId(saleDetailId);

			// 5. orders_item의 sale_detail_id 연결 끊기
			// → LEFT JOIN이 매칭되지 않음 → presale/list WHERE oi.orders_item_id IS NULL 충족
			ordersMapper.clearSaleDetailIdFromOrdersItem(ordersItemId);

			log.info(
					"선결제 상품으로 재생성됨 (사용자가 새로 주문 등록 가능) - saleDetailId: {}, ordersItemId: {}, inventoryId: {}",
					saleDetailId, ordersItemId, inventory.getInventoryId());
		}

		// 체험 선결제 재연결
		for (Inventory inventory : returnedInventories) {
			Long experienceDetailId = experienceMapper.findExperienceDetailIdByInventoryId(
					inventory.getInventoryId());

			if (experienceDetailId == null) {
				continue;
			}

			OrdersItem existingOrdersItem = ordersMapper.findOrdersItemByExperienceDetailId(
					experienceDetailId);

			if (existingOrdersItem != null &&
					!existingOrdersItem.getOrdersItemId().equals(ordersItemId)) {
				log.warn(
						"이미 다른 주문에 재연결됨 - experienceDetailId: {}, existingOrdersItemId: {}, newOrdersItemId: {}",
						experienceDetailId, existingOrdersItem.getOrdersItemId(), ordersItemId);
				continue;
			}

			experienceMapper.clearExperienceDetailInventoryId(experienceDetailId);
			ordersMapper.clearExperienceDetailIdFromOrdersItem(ordersItemId);

			log.info(
					"체험 선결제 상품으로 재생성됨 - experienceDetailId: {}, ordersItemId: {}, inventoryId: {}",
					experienceDetailId, ordersItemId, inventory.getInventoryId());
		}

		log.info("선결제 재연결 완료 - ordersItemId: {}, returnsId: {}", ordersItemId, returnsId);
	}
}
