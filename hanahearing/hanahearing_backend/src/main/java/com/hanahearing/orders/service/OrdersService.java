package com.hanahearing.orders.service;

import static com.hanahearing.common.utils.CreateCodeUtils.createDateIndexCode;
import static com.hanahearing.common.utils.ParsingUtils.extractOrdersId;
import static com.hanahearing.common.utils.StringProcessingUtils.formatPhoneNumber;
import static com.hanahearing.exception.handler.OrdersExceptionHandler.validateAuthorizationAboutOrders;
import static com.hanahearing.exception.handler.OrdersExceptionHandler.validatePartPgCancelReq;
import static com.hanahearing.exception.handler.OrdersExceptionHandler.validateWholePgCancelReq;
import static com.hanahearing.filemanagement.manager.CommonFileManager.getFileUrl;
import static com.hanahearing.filemanagement.manager.CommonFileManager.saveFile;
import static com.hanahearing.orders.utils.CustomerNameFormatter.formatCustomerNames;
import static com.hanahearing.orders.utils.OrdersItemTypeUtils.isEarMold;
import static com.hanahearing.orders.utils.OrdersItemTypeUtils.isInTheEar;
import static com.hanahearing.orders.utils.OrdersItemTypeUtils.isOpenEar;

import com.hanahearing.account.deposit.mapper.DepositMapper;
import com.hanahearing.alert.service.AlertService;
import com.hanahearing.common.MailSendManager;
import com.hanahearing.common.utils.ExcelUtils;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.domain.CategoryTree;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.HearingAidOutput;
import com.hanahearing.domain.HearingAidType;
import com.hanahearing.domain.Inventory;
import com.hanahearing.domain.Manufacturer;
import com.hanahearing.domain.Orders;
import com.hanahearing.domain.OrdersItem;
import com.hanahearing.domain.OrdersItemDocument;
import com.hanahearing.domain.OrdersItemDocumentFile;
import com.hanahearing.domain.OrdersPayment;
import com.hanahearing.domain.OrdersPaymentInicis;
import com.hanahearing.domain.Platform;
import com.hanahearing.domain.ProductCategory;
import com.hanahearing.domain.ProductDetailView;
import com.hanahearing.domain.Purchase;
import com.hanahearing.domain.Sale;
import com.hanahearing.domain.SalesPurchaseHistory;
import com.hanahearing.domain.TradeStatement;
import com.hanahearing.purchase.dto.SalesPurchaseHistoryData;
import com.hanahearing.domain.User;
import com.hanahearing.domain.enums.PurchaseType;
import java.util.Map;
import com.hanahearing.experience.dto.model.ExperienceDetailData;
import com.hanahearing.experience.dto.model.ExperienceDetailItemData;
import com.hanahearing.experience.mapper.ExperienceMapper;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.DuplicateDataException;
import com.hanahearing.exception.InvalidConditionException;
import com.hanahearing.exception.InvalidFormException;
import com.hanahearing.exception.NoneDataException;
import com.hanahearing.exception.OrdersException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.filemanagement.manager.CommonFileManager;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.hqinvoice.dto.HqInvoiceReq;
import com.hanahearing.hqinvoice.service.HqInvoiceService;
import com.hanahearing.hqprocesshistory.service.HqProcessHistoryService;
import com.hanahearing.inventory.service.InventoryService;
import com.hanahearing.orders.dto.FindOrdersData;
import com.hanahearing.orders.dto.FindOrdersItemByOrdersData;
import com.hanahearing.orders.dto.GetOrdersData;
import com.hanahearing.orders.dto.GetOrdersPaymentByOrdersData;
import com.hanahearing.orders.dto.req.CreateOrdersItemDocumentFilesReq;
import com.hanahearing.orders.dto.req.CreateOrdersPaymentReq;
import com.hanahearing.orders.dto.req.CreateOrdersReq;
import com.hanahearing.orders.dto.req.FindOrdersReq;
import com.hanahearing.orders.dto.req.FindProductForOrdersReq;
import com.hanahearing.orders.dto.res.CreateOrdersRes;
import com.hanahearing.orders.dto.res.FindAidCategoryRes;
import com.hanahearing.orders.dto.res.FindAidManufacturerRes;
import com.hanahearing.orders.dto.res.FindAidOutputTypeRes;
import com.hanahearing.orders.dto.res.FindAidPlatformRes;
import com.hanahearing.orders.dto.res.FindAidTypeRes;
import com.hanahearing.orders.dto.res.FindOrdersRes;
import com.hanahearing.orders.dto.res.FindProductForOrdersRes;
import com.hanahearing.orders.dto.res.GetOrdersItemDocumentRes;
import com.hanahearing.orders.dto.res.GetOrdersPaymentRes;
import com.hanahearing.orders.dto.res.GetOrdersRes;
import com.hanahearing.orders.kginicis.dto.req.PgCancelReq;
import com.hanahearing.orders.kginicis.dto.req.PgPaymentApprovalReq;
import com.hanahearing.orders.kginicis.dto.req.PgRequestInitReq;
import com.hanahearing.orders.kginicis.dto.res.PgPartCancelRes;
import com.hanahearing.orders.kginicis.dto.res.PgPaymentApprovalRes;
import com.hanahearing.orders.kginicis.dto.res.PgPaymentVoidRes;
import com.hanahearing.orders.kginicis.dto.res.PgRequestInitRes;
import com.hanahearing.orders.kginicis.dto.res.PgWholeCancelRes;
import com.hanahearing.orders.kginicis.manager.KgInicisManager;
import com.hanahearing.orders.mapper.OrdersMapper;
import com.hanahearing.product.mapper.ProductMapper;
import com.hanahearing.purchase.mapper.PurchaseMapper;
import com.hanahearing.purchase.mapper.SalesPurchaseHistoryMapper;
import com.hanahearing.sale.dto.model.SaleDetailItemData;
import com.hanahearing.sale.mapper.SaleMapper;
import com.hanahearing.taxinvoice.dto.OrdersItemJoin;
import com.hanahearing.tradestatement.service.TradeStatementService;
import com.hanahearing.user.mapper.UserMapper;
import java.io.IOException;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrdersService {

	private final OrdersMapper ordersMapper;
	private final SaleMapper saleMapper;
	private final ExperienceMapper experienceMapper;
	private final DepositMapper depositMapper;
	private final PurchaseMapper purchaseMapper;
	private final FranchiseMapper franchiseMapper;
	private final SalesPurchaseHistoryMapper salesPurchaseHistoryMapper;
	private final KgInicisManager kgInicisManager;
	private final MailSendManager mailSendManager;
	private final ProductMapper productMapper;

	private final AlertService alertService;
	private final PgPaymentService pgPaymentService;
	private final HqProcessHistoryService hqProcessHistoryService;
	private final TradeStatementService tradeStatementService;
	private final HqInvoiceService hqInvoiceService;
	private final UserMapper userMapper;
	private final CommonFileManager commonFileManageManager;

	private static final boolean ROLL_FORWARD_ADJUSTMENTS = true;
	private final InventoryService inventoryService;

	// NOTE : 주문 = (예치금, PG) 수리 = 후입금(후입금 = (예치금, PG)))


	@Transactional(readOnly = true)
	public List<FindAidCategoryRes> findAidCategory() {
		List<ProductCategory> productCategoryList = ordersMapper.findAllProductCategory();
		return FindAidCategoryRes.fromEntities(productCategoryList);
	}

	@Transactional(readOnly = true)
	public List<FindAidManufacturerRes> findAidManufacturer() {
		List<Manufacturer> manufacturerList = ordersMapper.findAllManufacturer();
		return FindAidManufacturerRes.fromEntities(manufacturerList);
	}

	@Transactional(readOnly = true)
	public List<FindAidPlatformRes> findAidPlatform(Integer productCategoryId,
			Integer manufacturerId) {
		List<CategoryTree> categoryTreeList = ordersMapper.findCategoryTreeByProductCategoryIdAndManufacturerId(
				productCategoryId, manufacturerId);
		categoryTreeList = categoryTreeList.stream().filter(c -> c.getPlatformId() != null)
				.toList(); // platformId가 null이 아닌 애들에 대해서만 삽입

		if (categoryTreeList.isEmpty()) {
			return FindAidPlatformRes.fromEntities(new ArrayList<>());
		}

		List<Platform> platformList = ordersMapper.findPlatformByCategoryTreeList(categoryTreeList);
		return FindAidPlatformRes.fromEntities(platformList);
	}

	@Transactional(readOnly = true)
	public List<FindAidTypeRes> findAidType(Integer productCategoryId, Integer manufacturerId) {
		List<CategoryTree> categoryTreeList = ordersMapper.findCategoryTreeByProductCategoryIdAndManufacturerId(
				productCategoryId, manufacturerId);
		categoryTreeList = categoryTreeList.stream().filter(c -> c.getHearingAidTypeId() != null)
				.toList(); // platformId가 null이 아닌 애들에 대해서만 삽입

		if (categoryTreeList.isEmpty()) {
			return FindAidTypeRes.fromEntities(new ArrayList<>());
		}

		List<HearingAidType> hearingAidTypeList = ordersMapper.findHearingAidTypeByCategoryTreeList(
				categoryTreeList);
		return FindAidTypeRes.fromEntities(hearingAidTypeList);
	}

	@Transactional(readOnly = true)
	public List<FindAidOutputTypeRes> findAidOutputType(Integer productCategoryId,
			Integer manufacturerId) {
		List<CategoryTree> categoryTreeList = ordersMapper.findCategoryTreeByProductCategoryIdAndManufacturerId(
				productCategoryId, manufacturerId);
		categoryTreeList = categoryTreeList.stream().filter(c -> c.getHearingAidOutputId() != null)
				.toList(); // platformId가 null이 아닌 애들에 대해서만 삽입

		if (categoryTreeList.isEmpty()) {
			return FindAidOutputTypeRes.fromEntities(new ArrayList<>());
		}

		List<HearingAidOutput> hearingAidOutputList = ordersMapper.findHearingAidOutputByCategoryTreeList(
				categoryTreeList);
		return FindAidOutputTypeRes.fromEntities(hearingAidOutputList);
	}

	@Transactional(readOnly = true)
	public FindProductForOrdersRes findProductsForOrders(FindProductForOrdersReq req,
			Integer franchiseId) {
		if (Boolean.TRUE.equals(req.getOnlyOrderRequired())) {
			log.info("주문 상품 목록 조회 - 주문이 필요한 상품만. franchiseId={}", franchiseId);
		}
		List<ProductDetailView> productDetailViewList = ordersMapper.findProductViewForOrders(req);

		for (ProductDetailView product : productDetailViewList) {
			List<String> l = productMapper.findOutput(product.getHearingAidOutput());
			product.setHearingAidOutputName(l);

			List<String> l2 = productMapper.findSerialNumber(Long.valueOf(product.getProductId()));
			product.setSerialNumberList(l2);

		}

		Franchise franchise = franchiseMapper.getFranchiseDetail(franchiseId);
		int totalCount = ordersMapper.findProductViewForOrdersCount(req);

		return FindProductForOrdersRes.fromViews(franchise, totalCount, productDetailViewList);
	}

	@Transactional
	public CreateOrdersRes createOrders(User user, Integer franchiseId, CreateOrdersReq req) {
		List<Franchise> franchiseList = userMapper.findFranchiseByUser(user);
		List<Integer> franchiseIdList = franchiseList.stream().map(Franchise::getFranchiseId).toList();
		validateAuthorizationAboutOrders(franchiseIdList, franchiseId);

		int todayIndex = ordersMapper.getOrdersTodayIndex(franchiseId) + 1;
		Orders orders = Orders.createOrders(createDateIndexCode("O", franchiseId, todayIndex),
				franchiseId, user.getUserId(), req);
		ordersMapper.createOrders(orders);

		Map<Integer, Long> ordersItemDocumentMap = new LinkedHashMap<>();
		Set<Long> processedSaleIds = new HashSet<>(); // 처리된 saleId 중복 방지

		for (CreateOrdersReq.OrdersItemReq ordersItemReq : req.getOrdersItemReqList()) {
			if (ordersItemReq.getSaleDetailId() != null && ordersItemReq.getExperienceDetailId() != null) {
				throw new CommonException(ExceptionCode.EXPERIENCE_PRESALE_SALE_AND_EXPERIENCE_BOTH);
			}

			// 선결제 품목 검증 (판매)
			if (ordersItemReq.getSaleDetailId() != null) {
				SaleDetailItemData saleDetail = saleMapper.getSaleDetailItemData(
						ordersItemReq.getSaleDetailId());
				if (saleDetail == null) {
					throw new CommonException(ExceptionCode.PRESALE_ITEM_NOT_FOUND);
				}
				// 취소된 판매의 선결제 품목은 주문에 넣을 수 없음
				Sale sale = saleMapper.findSaleById(saleDetail.getSaleId());
				if (sale != null && "CANCELED".equals(sale.getSaleStatus())) {
					throw new CommonException(ExceptionCode.PRESALE_ITEM_CANCELED);
				}

				// 방향 검증
				if (!Objects.equals(saleDetail.getSide(), ordersItemReq.getEarSide())) {
					throw new CommonException(ExceptionCode.PRESALE_ITEM_SIDE_MISMATCH);
				}

				// 수량 검증 (선결제는 1개만 가능)
				if (ordersItemReq.getQuantity() != 1) {
					throw new CommonException(ExceptionCode.PRESALE_ITEM_QUANTITY_INVALID);
				}
			}

			// 체험 선결제 품목 검증
			if (ordersItemReq.getExperienceDetailId() != null) {
				ExperienceDetailItemData experienceDetail = experienceMapper.getExperienceDetailItemData(
						ordersItemReq.getExperienceDetailId());
				if (experienceDetail == null) {
					throw new CommonException(ExceptionCode.EXPERIENCE_PRESALE_ITEM_NOT_FOUND);
				}
				Long experienceId = experienceMapper.getExperienceIdByExperienceDetailId(
						ordersItemReq.getExperienceDetailId());
				ExperienceDetailData experience = experienceId != null
						? experienceMapper.getExperienceDetail(experienceId) : null;
				if (experience != null && experience.getCanceledAt() != null) {
					throw new CommonException(ExceptionCode.EXPERIENCE_PRESALE_ITEM_CANCELED);
				}
				if (!Objects.equals(experienceDetail.getSide(), ordersItemReq.getEarSide())) {
					throw new CommonException(ExceptionCode.EXPERIENCE_PRESALE_ITEM_SIDE_MISMATCH);
				}
				if (ordersItemReq.getQuantity() != 1) {
					throw new CommonException(ExceptionCode.EXPERIENCE_PRESALE_ITEM_QUANTITY_INVALID);
				}
			}

			// 선결제 품목 + 주문서: 고객명 필수 검증 (판매)
			if (ordersItemReq.getSaleDetailId() != null &&
					ordersItemReq.getOrdersItemDocumentReq() != null) {

				String customerName = ordersItemReq.getOrdersItemDocumentReq().getCustomerName();

				if (customerName == null || customerName.trim().isEmpty()) {
					throw new CommonException(ExceptionCode.PRESALE_ORDER_DOCUMENT_CUSTOMER_NAME_REQUIRED);
				}
			}

			// 체험 선결제 품목 + 주문서: 고객명 필수 검증
			if (ordersItemReq.getExperienceDetailId() != null &&
					ordersItemReq.getOrdersItemDocumentReq() != null) {
				String customerName = ordersItemReq.getOrdersItemDocumentReq().getCustomerName();
				if (customerName == null || customerName.trim().isEmpty()) {
					throw new CommonException(ExceptionCode.EXPERIENCE_PRESALE_ORDER_DOCUMENT_CUSTOMER_NAME_REQUIRED);
				}
			}

			if ((isInTheEar(ordersItemReq) || isEarMold(ordersItemReq) || isOpenEar(ordersItemReq))
					&& ordersItemReq.getOrdersItemDocumentReq() == null) {
				throw new InvalidFormException(ordersItemReq.getHearingAidTypeKor() + "주문서 데이터");
			}

			if (ordersItemReq.getOrdersItemDocumentReq() != null) {
				ordersItemReq.setHearingAidTypeKor(ordersItemReq.getOrdersItemDocumentReq().getOrderType());
			}
			OrdersItem ordersItem = ordersItemReq.toEntity(orders.getOrdersId());
			ordersMapper.createOrdersItem(ordersItem);

			if (isEarMold(ordersItemReq) || isInTheEar(ordersItemReq) || isOpenEar(ordersItemReq)) {
				Optional.ofNullable(ordersItemReq.getOrdersItemDocumentReq())
						.ifPresent(ordersItemDocumentReq -> {
							OrdersItemDocument ordersItemDocument = ordersItemDocumentReq.toEntity(
									ordersItem.getOrdersItemId());
							ordersMapper.createOrdersItemDocument(ordersItemDocument);
							ordersItemDocumentMap.put(ordersItemReq.getProductIndex(),
									ordersItemDocument.getOrdersItemDocumentId());
						});
			}
		}

		// 매입 등록
		savePurchase(user, franchiseId, orders.getOrdersId(), req);

		return CreateOrdersRes.transferOrdersData(orders.getOrdersId(), ordersItemDocumentMap);
	}

	@Transactional
	public void deleteOrders(User user, Integer franchiseId, Long ordersId) {
		// 권한 검증
		List<Franchise> franchiseList = userMapper.findFranchiseByUser(user);
		List<Integer> franchiseIdList = franchiseList.stream().map(Franchise::getFranchiseId).toList();
		validateAuthorizationAboutOrders(franchiseIdList, franchiseId);

		// 주문 존재 여부 확인
		Orders orders = Optional.ofNullable(ordersMapper.getOrdersById(ordersId))
				.orElseThrow(() -> new NoneDataException("주문 "));

		// 결제 내역 확인 - 이미 결제된 주문은 삭제 불가
		OrdersPayment payment = ordersMapper.getOrdersPaymentByOrdersId(ordersId);
		if (payment != null) {
			throw new CommonException(ExceptionCode.ALREADY_PAID_ORDER);
		}

		// 연관된 데이터를 역순으로 삭제 단, 실제파일은 마지막에 삭제
		var orderMap = ordersMapper.selectOrdersKeyTree(ordersId);
		try {
			List<OrdersItemDocumentFile> files = new ArrayList<>();
			var ordersItemIds = orderMap.getOrdersItemIds();
			if (!ordersItemIds.isEmpty()) {
				ordersItemIds.forEach(ordersItemId -> {
					var ordersItemDocumentIds = ordersItemId.getOrdersItemDocumentIds();
					if (!ordersItemDocumentIds.isEmpty()) {
						ordersItemDocumentIds.forEach(ordersItemDocumentId -> {
							var ordersItemDocumentFileIds = ordersItemDocumentId.getOrdersItemDocumentFileIds();
							if (!ordersItemDocumentFileIds.isEmpty()) {
								ordersItemDocumentId.getOrdersItemDocumentFileIds()
										.forEach(ordersItemDocumentFileId -> {
											files.add(OrdersItemDocumentFile.builder()
													.ordersItemDocumentFileId(
															ordersItemDocumentFileId.getOrdersItemDocumentFileId())
													.fileKey(ordersItemDocumentFileId.getFileKey())
													.fileOrgname(ordersItemDocumentFileId.getFileOrgname())
													.build());
										});
							}
							// 1. orders_item_document_file 삭제
							ordersMapper.deleteOrdersItemDocumentFileByDocumentId(
									ordersItemDocumentId.getOrdersItemDocumentId());
						});
					}
					// 2. 주문서 삭제
					ordersMapper.deleteOrdersItemDocumentByOrdersItemId(ordersItemId.getOrdersItemId());
				});
			}

			// 3. 주문 품목 삭제
			ordersMapper.deleteOrdersItemByOrdersId(orderMap.getOrdersId());

			// 4. 매입 기록 삭제 (기존 메소드 활용)
			Long purchaseId = purchaseMapper.findPurchaseIdByOrdersId(ordersId);
			if (purchaseId != null) {
				SalesPurchaseHistoryData historyData = salesPurchaseHistoryMapper.findPurchaseHistoryAsRef(purchaseId);
				if (historyData != null) {
					salesPurchaseHistoryMapper.updateHistoryAsDeleted(historyData.getSalesPurchaseHistoryId());
				}
			}
			purchaseMapper.deletePurchaseByOrdersId(ordersId);

			// 5. 주문 삭제
			ordersMapper.deleteOrdersById(ordersId);

			for (OrdersItemDocumentFile file : files) {
				try {
					commonFileManageManager.deleteFile(file.getFileKey(), file.getFileOrgname(),
							"orders_item_document");
				} catch (Exception e) {
					log.warn("파일 삭제 실패: {}", file.getFileUrl(), e);
				}
			}

			log.info("미결제 주문 삭제 완료: ordersId={}, franchiseId={}, userId={}",
					ordersId, franchiseId, user.getUserId());

		} catch (Exception e) {
			log.error("주문 삭제 중 오류 발생: ordersId={}", ordersId, e);
			throw new OrdersException(ExceptionCode.ORDERS_DELETE_FAILED);
		}
	}

	@Transactional
	public void createOrdersDocumentFiles(CreateOrdersItemDocumentFilesReq req,
			Integer franchiseId) {
		for (Map.Entry<String, MultipartFile> entry : req.getOrdersItemDocumentFileMap_().entrySet()) {
			String keyStr = entry.getKey();
			Long documentId;
			String earSide = null;

			// "107_Lt" 또는 "107_Rt" 형식 파싱
			if (keyStr.contains("_")) {
				String[] parts = keyStr.split("_");
				documentId = Long.parseLong(parts[0]);
				earSide = parts[1]; // "Lt" 또는 "Rt"

				// Lt/Rt를 L/R로 변환 (DB 컬럼 값에 맞춤)
				if ("Lt".equals(earSide)) {
					earSide = "L";
				} else if ("Rt".equals(earSide)) {
					earSide = "R";
				}
			} else {
				// 하위 호환성: 기존 방식도 지원 (earSide 없이)
				documentId = Long.parseLong(keyStr);
			}

			MultipartFile file = entry.getValue();
			String key = UUID.randomUUID().toString();
			saveFile(key, file, getFileUrl("orders_item_document", franchiseId));

			OrdersItemDocumentFile ordersItemDocumentFile =
					new OrdersItemDocumentFile(documentId, key, getFileUrl("orders_item_document"
							, franchiseId), file.getOriginalFilename());

			// earSide 설정
			if (earSide != null) {
				ordersItemDocumentFile.setEarSide(earSide);
			}

			ordersMapper.createOrdersItemDocumentFile(ordersItemDocumentFile);
		}
	}

	@Transactional
	public void savePurchase(User user, Integer franchiseId, Long ordersId, CreateOrdersReq req) {
		// 주문 등록 시 매입 추가
		int size = req.getOrdersItemReqList().size() - 1;
		String firstProduct = req.getOrdersItemReqList().getFirst().getProductName();
		String productNames = req.getOrdersItemReqList().stream()
				.map(CreateOrdersReq.OrdersItemReq::getProductName)
				.filter(Objects::nonNull)
				.collect(Collectors.joining(","));
		Long totalPrice = req.getOrdersItemReqList().stream()
				.map(x ->
						Optional.ofNullable(x.getPurchaseTotalPrice()).orElse(0L) +
								((long) Optional.ofNullable(x.getQuantity()).orElse(0) * Optional.ofNullable(
										x.getHearingAidRoyalty()).orElse(0))
				)
				.mapToLong(Long::longValue)
				.sum();

		String purchaseNameStr = size > 0
				? Optional.ofNullable(firstProduct).orElse("") + "외 " + size + "건"
				: Optional.ofNullable(firstProduct).orElse("");

		Purchase purchase = Purchase.builder().franchiseId(franchiseId).purchaseName(purchaseNameStr)
				.purchaseType(9).content(productNames).totalAmount(totalPrice).ordersId(ordersId)
				.occurredAt(LocalDate.now()).registeredBy(user.getUserId()).build();
		purchaseMapper.insert(purchase);

		// 매출입 이력 insert

		String purchaseTypeStr = PurchaseType.fromCode(purchase.getPurchaseType()).getLabel();

		SalesPurchaseHistory history = SalesPurchaseHistory.builder()
				.franchiseId(purchase.getFranchiseId())
				.type(1)
				.details(purchaseTypeStr)
				.content(purchase.getContent())
				.refTableName("purchase")
				.refTablePk(purchase.getPurchaseId())
				.occurredAt(purchase.getOccurredAt())
				.totalAmount(purchase.getTotalAmount())
				.registeredBy(purchase.getRegisteredBy())
				.build();

		salesPurchaseHistoryMapper.insert(history);

	}

	// 주문 취소 시  매입 등록 내역 삭제
	// TO-DO : 예외 처리 필요
	@Transactional
	public void deletePurchase(Long ordersId) {
		purchaseMapper.deletePurchaseByOrdersId(ordersId);
	}

	// NOTE : PG 전체 흐름1 : 프론트에서 백엔드로 초기 구성 데이터 요청(singKey 등의 주요 값은 백엔드에만 있음, 노출되어서는 안되는 값임)
	// NOTE : PG 전체 흐름2 : 해당 값을 통해서 프론트에서 PG 이니시스 쪽으로 API를 요청하고 해당 값에 대한 응답을 백엔드의 승인요청 api로 오도록 redirect uri를 입력
	// NOTE : PG 전체 흐름3 : 백엔드에서 응답받은 값을 통해서 PG 이니시스 쪽으로 승인요청 API를 요청
	// NOTE : PG 전체 흐름4 : 승인요청 API 응답 성공 시 백엔드에서 필요한 로직 처리(DB 저장등) , 실패 시에는 실패 url로 redirect
	// NOTE : PG 전체 흐름5 : 백엔드에서 필요한 로직 처리 실패 시 PG 이니시스 쪽으로 망취소 요청 API를 호출하고 실패 url로 redirect, 백엔드 로직 성공 시에는 성공 url로 redirect
	// NOTE : PG 전체 흐름6 : 망취소 요청도 실패한 경우에는 DB에 해당 관련 데이터 저장

	@Transactional(readOnly = true)
	public PgRequestInitRes initializePgRequest(User user, PgRequestInitReq req) {
		Orders orders = Optional.ofNullable(
				ordersMapper.getOrdersById(req.getOrdersId())
		).orElseThrow(() -> new NoneDataException("주문 데이터가"));

		List<Franchise> franchiseList = userMapper.findFranchiseByUser(user);
		List<Integer> franchiseIdList = franchiseList.stream().map(Franchise::getFranchiseId).toList();
		validateAuthorizationAboutOrders(franchiseIdList, orders.getFranchiseId());

		return kgInicisManager.InitializePgRequest(user, req);
	}

	// NOTE : 부분 트렌젝션만 활용, 외부 서비스에 의존, 비즈니스 흐름의 일부
	public String controlPgPaymentApproval(User user, PgPaymentApprovalReq req) {
		Orders orders = Optional.ofNullable(
				ordersMapper.getOrdersById(extractOrdersId(req.getOrderNumber()))
		).orElseThrow(() -> new NoneDataException("주문 데이터가"));

		PgPaymentApprovalRes pgPaymentApprovalRes = requestPgPaymentApproval(
				req); // NOTE : 승인 요청 API 전송 및 응답 확인
		if (!pgPaymentApprovalRes.getResultCode().equals("0000")) {
			return "/hanahearing/order/cancel";
		}

		try {
			pgPaymentService.createOrdersPaymentInicis(pgPaymentApprovalRes); // NOTE : 승인 완료한 데이터 DB 저장
		} catch (Exception e) { // NOTE : DB 저장 시 예외 발생 => 망취소 처리
			PgPaymentVoidRes pgPaymentVoidRes = requestPgPaymentVoid(req,
					pgPaymentApprovalRes); // NOTE : 망취소 요청
			pgPaymentService.createPaymentCancelFailLog(pgPaymentVoidRes,
					pgPaymentApprovalRes.getTotPrice()); // NOTE : 망취소 실패시에만 망취소 요청 데이터 저장
			return "/hanahearing/order/cancel"; // NOTE : 실패 시 실패 페이지로 redirect
		}

		return "/hanahearing/order/success"; // NOTE : 성공 시 성공 페이지로 redirect
	}

//    public String controlPgPaymentApproval(User user, PgPaymentApprovalReq req){
//        try {
//            Orders orders = Optional.ofNullable(
//                    ordersMapper.GetOrdersById(extractOrdersId(req.getOrderNumber()))
//            ).orElseThrow(() -> new NoneDataException("주문 데이터가"));
//
//            PgPaymentApprovalRes pgPaymentApprovalRes = requestPgPaymentApproval(req); // 승인 요청 API 전송 및 응답 확인
//            mailSendManager.sendErrorLog("", "[PG 승인 응답] " + pgPaymentApprovalRes.toString());
//
//            try {
//                pgPaymentService.createOrdersPaymentInicis(pgPaymentApprovalRes); // 승인 완료한 데이터 DB 저장
//            } catch (Exception e) {
//                // DB 저장 시 예외 => 망취소 처리
//                mailSendManager.sendErrorLog("", "[DB 저장 오류] " + e.getMessage() + "로그 : " + getStackTraceAsString(e));
//
//                PgPaymentVoidRes pgPaymentVoidRes = requestPgPaymentVoid(req, pgPaymentApprovalRes); // 망취소 요청
//                pgPaymentService.createPaymentCancelFailLog(pgPaymentVoidRes, pgPaymentApprovalRes.getTotPrice());
//
//                mailSendManager.sendErrorLog("", "[망취소 응답] " + pgPaymentVoidRes.toString());
//
//                return "/hanahearing/order/cancel"; // 실패 페이지
//            }
//
//            return "/hanahearing/order/success"; // 성공 페이지
//
//        } catch (Exception e) {
//            // 전체 흐름에서 발생할 수 있는 예외를 포괄 처리
//            mailSendManager.sendErrorLog("", "[전체 예외 처리] " + e.getMessage() + "로그 : " + getStackTraceAsString(e));
//            return "/hanahearing/order/cancel";
//        }
//    }

	public PgPaymentApprovalRes requestPgPaymentApproval(PgPaymentApprovalReq req) {
		return kgInicisManager.requestPgPaymentApproval(req);
	}

	// NOTE : void = 망취소라는 의미
	public PgPaymentVoidRes requestPgPaymentVoid(PgPaymentApprovalReq req, PgPaymentApprovalRes res) {
		return kgInicisManager.requestPgPaymentVoid(req, res);
	}

	public Long controlPgPaymentCancelWhole(User user, PgCancelReq req) {
		validateWholePgCancelReq(req);

		List<Franchise> franchiseList = userMapper.findFranchiseByUser(user);
		List<Integer> franchiseIdList = franchiseList.stream()
				.map(Franchise::getFranchiseId)
				.toList();

		OrdersPayment ordersPayment = ordersMapper.getOrdersPaymentByOrdersId(req.getOrdersId());
		if (!ordersPayment.getPaymentStatus().equals("C")) {
			throw new InvalidConditionException();
		}
		Orders orders = Optional.ofNullable(
				ordersMapper.getOrdersById(ordersPayment.getOrdersId())
		).orElseThrow(() -> new NoneDataException("주문 데이터가"));
		validateAuthorizationAboutOrders(franchiseIdList, orders.getFranchiseId());

		OrdersPaymentInicis ordersPaymentInicis = ordersMapper.getOrdersPaymentInicisByOrdersId(
				req.getOrdersId());

		PgWholeCancelRes pgWholeCancelRes = requestPgPaymentCancelWhole(req, ordersPaymentInicis);

		return pgPaymentService.createPgCancelLogByWholeRes(ordersPaymentInicis, pgWholeCancelRes);
	}

	public PgWholeCancelRes requestPgPaymentCancelWhole(PgCancelReq req,
			OrdersPaymentInicis ordersPaymentInicis) {
		return kgInicisManager.requestPgPaymentCancelWhole(req, ordersPaymentInicis);
	}

	public Long controlPgPaymentCancelPart(User user, PgCancelReq req) {
		validatePartPgCancelReq(req);

		List<Franchise> franchiseList = userMapper.findFranchiseByUser(user);
		List<Integer> franchiseIdList = franchiseList.stream()
				.map(Franchise::getFranchiseId)
				.toList();

		OrdersPayment ordersPayment = ordersMapper.getOrdersPaymentByOrdersId(req.getOrdersId());
		if (!ordersPayment.getPaymentStatus().equals("C")) {
			throw new InvalidConditionException();
		}
		Orders orders = Optional.ofNullable(
				ordersMapper.getOrdersById(ordersPayment.getOrdersId())
		).orElseThrow(() -> new NoneDataException("주문 데이터가"));
		validateAuthorizationAboutOrders(franchiseIdList, orders.getFranchiseId());

		OrdersPaymentInicis ordersPaymentInicis = ordersMapper.getOrdersPaymentInicisByOrdersId(
				req.getOrdersId());

		PgPartCancelRes pgPartCancelRes = requestPgPaymentCancelPart(req, ordersPaymentInicis);

		return pgPaymentService.createPgCancelLogByPartRes(ordersPaymentInicis, pgPartCancelRes);
	}

	public PgPartCancelRes requestPgPaymentCancelPart(PgCancelReq req,
			OrdersPaymentInicis ordersPaymentInicis) {
		return kgInicisManager.requestPgPaymentCancelPart(req, ordersPaymentInicis);
	}


	@Transactional
	public Long createOrdersPayment(User user, Long ordersId, CreateOrdersPaymentReq req,
			Integer franchiseId) {
		Optional.ofNullable(ordersMapper.getOrdersPaymentByOrdersId(ordersId))
				.ifPresent(op -> {
					throw new DuplicateDataException("결제정보가 존재합니다.");
				});

		// 0) 직영점 여부 확인
		Franchise franchise = franchiseMapper.getFranchiseDetail(franchiseId);
		if (franchise == null) {
			throw new OrdersException(ExceptionCode.NO_FRANCHISE_DATA);
		}
		boolean isHQ = "hh".equalsIgnoreCase(franchise.getFranchiseCode());

		// 1) 예치금 결제 데이터 검증: 직영점은 스킵
		if ("D".equals(req.getPaymentMethod())) {
			if (!isHQ) {
				Optional.ofNullable(depositMapper.getDepositPaymentInfoByOrdersId(ordersId))
						.orElseThrow(() -> new OrdersException(ExceptionCode.NOT_FOUND_DEPOSIT_PAYMENT_DATA));
			} else {
				log.info("직영점(hh): 예치금 결제 데이터 검증 스킵");
			}
		}

		// NOTE : 신용카드의 경우 결제데이터가 없다면, 예외처리
		if ("C".equals(req.getPaymentMethod())) {
			Optional.ofNullable(ordersMapper.getOrdersPaymentInicisByOrdersId(ordersId))
					.orElseThrow(() -> new OrdersException(ExceptionCode.NOT_FOUND_INICIS_PAYMENT_DATA));
		}

		Orders orders = ordersMapper.getOrdersById(ordersId);
		orders.updateOrdersStatus(req);
		ordersMapper.updateOrdersStatus(orders);

		OrdersPayment ordersPayment = req.toEntity(ordersId);

		// 3) 남은 예치금 조회: 직영점에서 미개설일 수 있으니 기본값 0 허용
		Long remainingDeposit = depositMapper.findDepositBalance(franchiseId);
		if (remainingDeposit == null) {
			if (isHQ) {
				remainingDeposit = 0L;
				log.info("직영점(hh): 예치금 계좌 없음 -> remainingDeposit=0 처리");
			} else {
				throw new OrdersException(ExceptionCode.NOT_FOUND_REMAINING_DEPOSIT_DATA);
			}
		}
		ordersPayment.setRemainingDeposit(remainingDeposit);
		ordersMapper.createOrdersPayment(ordersPayment);

		// NOTE : 재고 처리
		List<Inventory> inventoryList = new ArrayList<>();
		List<OrdersItemJoin> ordersItemList = ordersMapper.findOrdersItemByOrdersId(ordersId);
		for (OrdersItemJoin ordersItem : ordersItemList) {
			for (int i = 0; i < ordersItem.getQuantity(); i++) {
				inventoryList.add(new Inventory(orders.getFranchiseId(), ordersItem.getEarSide(),
						ordersItem.getProductId(), ordersItem.getOrdersItemId()));
			}
		}
		ordersMapper.createInventoryList(inventoryList);

		// 선결제 품목인 경우 sale_detail.inventory_id 업데이트 및 재고 상태 변경
		for (OrdersItemJoin ordersItem : ordersItemList) {
			if (ordersItem.getSaleDetailId() != null) {
				// 연결된 판매가 이미 취소면 취소 판매에 재고를 다시 묶지 않는다.
				// 새로 만든 재고는 판매가능(1)을 유지하고 판매대기(2)로 바꾸지 않는다.
				Long linkedSaleId = saleMapper.getSaleIdBySaleDetailId(ordersItem.getSaleDetailId());
				Sale linkedSale = linkedSaleId != null ? saleMapper.findSaleById(linkedSaleId) : null;
				if (linkedSale != null && "CANCELED".equals(linkedSale.getSaleStatus())) {
					log.info(
							"선결제 품목 주문결제 - 판매 취소 건이므로 inventory 연결 및 판매대기 처리 생략: ordersItemId={}, saleDetailId={}, saleId={}",
							ordersItem.getOrdersItemId(), ordersItem.getSaleDetailId(), linkedSaleId);
					continue;
				}

				// 해당 ordersItemId로 생성된 inventory 찾기
				for (Inventory inv : inventoryList) {
					if (inv.getOrdersItemId().equals(ordersItem.getOrdersItemId())) {
						// sale_detail.inventory_id 업데이트
						saleMapper.updateSaleDetailInventoryId(ordersItem.getSaleDetailId(),
								inv.getInventoryId());

						// inventory_status_sale을 '2'(판매 대기)로 변경
						inventoryService.updateInventorySaleStatus(Long.valueOf(inv.getInventoryId()), 2);

						log.info(
								"선결제 품목 주문결제 - inventory 연결 및 상태 변경: inventoryId={}, saleDetailId={}, status=2(판매 대기)",
								inv.getInventoryId(), ordersItem.getSaleDetailId());
						break;
					}
				}
			}
		}

		// 체험 선결제 품목인 경우 experience_detail.inventory_id 업데이트 및 재고 상태 변경
		// 상태: sale_at 있으면 판매완료(3), paid_at 있으면 체험중(7), 아니면 체험대기(6)
		// — 무조건 6으로 두면 T→판매 완료 후에도 재고가 체험중/대기로 남는 불일치가 난다.
		for (OrdersItemJoin ordersItem : ordersItemList) {
			if (ordersItem.getExperienceDetailId() != null) {
				for (Inventory inv : inventoryList) {
					if (inv.getOrdersItemId().equals(ordersItem.getOrdersItemId())) {
						experienceMapper.updateExperienceDetailInventoryId(
								ordersItem.getExperienceDetailId(), inv.getInventoryId());

						String experienceSide = normalizeExperienceEarSide(ordersItem.getEarSide());
						if (experienceSide != null && !experienceSide.isBlank()) {
							experienceMapper.updateExperienceDetailSide(
									ordersItem.getExperienceDetailId(), experienceSide);
						}

						int experienceSaleStatus = 6;
						Long experienceId = experienceMapper.getExperienceIdByExperienceDetailId(
								ordersItem.getExperienceDetailId());
						if (experienceId != null) {
							ExperienceDetailData experience =
									experienceMapper.getExperienceDetail(experienceId);
							if (experience != null) {
								if (experience.getSaleAt() != null) {
									experienceSaleStatus = 3;
								} else if (experience.getPaidAt() != null) {
									experienceSaleStatus = 7;
								}
							}
						}

						inventoryService.updateInventorySaleStatus(
								Long.valueOf(inv.getInventoryId()), experienceSaleStatus);

						log.info(
								"체험 선결제 품목 주문결제 - inventory 연결 및 상태 변경: inventoryId={}, experienceDetailId={}, status={}(3판매완료/6체험대기/7체험중)",
								inv.getInventoryId(),
								ordersItem.getExperienceDetailId(),
								experienceSaleStatus);
						break;
					}
				}
			}
		}

		if ("F".equals(req.getPaymentStatus())) {

			// 결제일(오늘)
			final LocalDate eventDate = LocalDate.now();
			String orderCode = orders.getOrderCode();
			String desc = "주문코드 " + orderCode;

			for (OrdersItem item : ordersItemList) {

				if (item.isEarmold()) {
					HqInvoiceReq invReq = buildHqInvoiceReqFromItem(item, Long.valueOf(franchiseId),
							ordersId, eventDate, user.getUserId(), desc);

					invReq.setPayAvailableFlag(false);

					hqInvoiceService.insertHqInvoice(invReq);
					continue;
				}

				final String taxCode = toTaxCode(item.getTaxType());
				final int qty =
						(item.getQuantity() == null || item.getQuantity() <= 0) ? 1 : item.getQuantity();
				final long unit = (item.getPurchaseUnitPrice() != null)
						? item.getPurchaseUnitPrice()
						: ((item.getPurchaseTotalPrice() != null) ? (item.getPurchaseTotalPrice() / qty) : 0L);

//				설명(비고)란 따로 없어보임
//				final String desc = buildOrderItemDesc(item);

				// 결제월 헤더 가져오기
				TradeStatement header = tradeStatementService.ensureHeaderLocked(Long.valueOf(franchiseId),
						eventDate);

				LocalDate targetMonth = eventDate.withDayOfMonth(1);
				if ("Y".equals(header.getIssuedFlag())) {
					// 이미 발행된 달이면 → 다음 미발행 월 찾기
					targetMonth = tradeStatementService.nextUnissuedMonth(Long.valueOf(franchiseId),
							eventDate);
				}

				// targetMonth에 신규 라인 등록
				tradeStatementService.addNewOccurrenceLine(
						Long.valueOf(franchiseId),
						orders.getOrdersAt(),             // 라인 날짜
						"1",                     // sourceType: ORDER
						ordersId,
						item.getOrdersItemId(),
						desc,
						taxCode,
						qty,
						unit,
						item.getHearingAidRoyalty()
				);
			}
		}

		return ordersPayment.getOrdersId();
	}

	@Transactional(readOnly = true)
	public GetOrdersPaymentRes getOrdersPaymentData(Long ordersId) {
		GetOrdersData ordersData = ordersMapper.getOrdersData(ordersId, null);
		List<OrdersItemJoin> ordersItemList = ordersMapper.findOrdersItemByOrdersId(ordersId);
		OrdersPayment ordersPayment = ordersMapper.getOrdersPaymentByOrdersId(ordersId);
		GetOrdersPaymentByOrdersData ordersPaymentData = GetOrdersPaymentByOrdersData.fromEntity(
				ordersPayment);
		return GetOrdersPaymentRes.fromData(ordersData, ordersItemList, ordersPaymentData);
	}

	/** 주문 목록 sortBy → SQL (화이트리스트) */
	private static final Map<String, String> ORDERS_LIST_SORT = Map.ofEntries(
			Map.entry("centerName", ListSortUtils.text("f.center_name")),
			Map.entry("orderCode", ListSortUtils.text("o.order_code")),
			Map.entry("orderProductSummary", ListSortUtils.text("oi_summary.product_name")),
			Map.entry("ordersAt", "o.orders_at"),
			Map.entry("createdAt", "o.created_at"),
			Map.entry("totalQuantity",
					"(SELECT COALESCE(SUM(oi.quantity), 0) FROM orders_item oi WHERE oi.orders_id = o.orders_id AND oi.is_deleted = false)"),
			Map.entry("purchaseTotalAmount",
					"(SELECT COALESCE(SUM(oi.purchase_total_price), 0) FROM orders_item oi WHERE oi.orders_id = o.orders_id AND oi.is_deleted = false)"),
			Map.entry("managerName", ListSortUtils.text("u.name")),
			Map.entry("status", "o.status"),
			Map.entry("franchiseTel", ListSortUtils.text("f.franchise_tel")),
			// 고객명: findOrdersRes 의 customer_names 서브쿼리 alias 참조
			Map.entry("customerName", ListSortUtils.text("customer_names.names")),
			// 미확인/처리/보류/취소 pill 건수 — OrdersMapper.xml SELECT 서브쿼리와 동일 표현식
			Map.entry("processedCount",
					"(SELECT COALESCE(SUM(oi.quantity), 0) FROM orders_item oi"
							+ " LEFT JOIN manufacturer_order_item_status mois ON oi.orders_item_id = mois.orders_item_id AND mois.manufacturer_id = oi.manufacturer_id"
							+ " WHERE oi.orders_id = o.orders_id AND oi.is_deleted = false"
							+ " AND mois.processed_at IS NOT NULL"
							+ " AND mois.processed_at >= COALESCE(mois.hold_at, '1970-01-01'::timestamp)"
							+ " AND mois.processed_at >= COALESCE(mois.canceled_at, '1970-01-01'::timestamp))"),
			Map.entry("holdCount",
					"(SELECT COALESCE(SUM(oi.quantity), 0) FROM orders_item oi"
							+ " LEFT JOIN manufacturer_order_item_status mois ON oi.orders_item_id = mois.orders_item_id AND mois.manufacturer_id = oi.manufacturer_id"
							+ " WHERE oi.orders_id = o.orders_id AND oi.is_deleted = false"
							+ " AND mois.hold_at IS NOT NULL"
							+ " AND mois.hold_at > COALESCE(mois.processed_at, '1970-01-01'::timestamp)"
							+ " AND mois.hold_at >= COALESCE(mois.canceled_at, '1970-01-01'::timestamp))"),
			Map.entry("canceledCount",
					"(SELECT COALESCE(SUM(oi.quantity), 0) FROM orders_item oi"
							+ " LEFT JOIN manufacturer_order_item_status mois ON oi.orders_item_id = mois.orders_item_id AND mois.manufacturer_id = oi.manufacturer_id"
							+ " WHERE oi.orders_id = o.orders_id AND oi.is_deleted = false"
							+ " AND mois.canceled_at IS NOT NULL"
							+ " AND mois.canceled_at > COALESCE(mois.processed_at, '1970-01-01'::timestamp)"
							+ " AND mois.canceled_at > COALESCE(mois.hold_at, '1970-01-01'::timestamp))"),
			Map.entry("unviewedCount",
					"(SELECT COALESCE(SUM(oi.quantity), 0) FROM orders_item oi"
							+ " LEFT JOIN manufacturer_order_item_status mois ON oi.orders_item_id = mois.orders_item_id AND mois.manufacturer_id = oi.manufacturer_id"
							+ " WHERE oi.orders_id = o.orders_id AND oi.is_deleted = false"
							+ " AND (mois.orders_item_id IS NULL"
							+ " OR (mois.processed_at IS NULL AND mois.hold_at IS NULL AND mois.canceled_at IS NULL)))"));

	private void applyOrdersListOrderBy(FindOrdersReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				ORDERS_LIST_SORT,
				"o.created_at DESC"));
	}

	@Transactional(readOnly = true)
	public FindOrdersRes findOrders(FindOrdersReq req) {
		applyOrdersListOrderBy(req);
		List<FindOrdersData> findOrdersDataList = ordersMapper.findOrdersRes(req);

		// Format customer names for each order
		for (FindOrdersData orderData : findOrdersDataList) {
			if (orderData.getCustomerNames() != null && !orderData.getCustomerNames().trim().isEmpty()) {
				orderData.setCustomerNames(formatCustomerNames(orderData.getCustomerNames()));
			}
			// Format phone numbers for each order
			if (orderData.getFranchiseTel() != null && !orderData.getFranchiseTel().isEmpty()) {
				orderData.setFranchiseTel(formatPhoneNumber(orderData.getFranchiseTel()));
			}
		}

		int totalSize = ordersMapper.findOrdersResSize(req);
		return FindOrdersRes.adjustmentFiled(req, totalSize, findOrdersDataList);
	}

	@Transactional
	public GetOrdersRes getOrders(User user, Long ordersId) {
		GetOrdersData ordersData = ordersMapper.getOrdersData(ordersId, null);

		// Format customer names
		if (ordersData.getCustomerNames() != null && !ordersData.getCustomerNames().trim().isEmpty()) {
			ordersData.setCustomerNames(formatCustomerNames(ordersData.getCustomerNames()));
		}

		// Format phone numbers
		if (ordersData.getFranchiseTel() != null && !ordersData.getFranchiseTel().isEmpty()) {
			ordersData.setFranchiseTel(formatPhoneNumber(ordersData.getFranchiseTel()));
		}

		List<FindOrdersItemByOrdersData> ordersItemDataList = ordersMapper.findOrdersItemDataByOrdersId(
				ordersId, user.getManufacturerIds());
		OrdersPayment ordersPayment = ordersMapper.getOrdersPaymentByOrdersId(ordersId);
		GetOrdersPaymentByOrdersData ordersPaymentData = GetOrdersPaymentByOrdersData.fromEntity(
				ordersPayment);
		return GetOrdersRes.fromData(ordersData, ordersItemDataList, ordersPaymentData);
	}


	@Transactional(readOnly = true)
	public GetOrdersItemDocumentRes getOrdersItemDocument(Long ordersItemId) {
		OrdersItemDocument ordersItemDocument = ordersMapper.getOrdersItemDocumentByOrdersItemId(
				ordersItemId);
		OrdersItemDocumentFile ordersItemDocumentFile = ordersMapper.getOrdersItemDocumentFileByOrdersItemDocumentId(
				ordersItemDocument.getOrdersItemDocumentId());

		OrdersItemDocumentFile ordersItemDocumentRightFile =
				ordersMapper.getOrdersItemDocumentRightFileByOrdersItemDocumentId(
						ordersItemDocument.getOrdersItemDocumentId());
		return GetOrdersItemDocumentRes.fromEntity(ordersItemDocument, ordersItemDocumentFile,
				ordersItemDocumentRightFile);
	}

	@Transactional
	public void check(User user, Long ordersId) {
		var found = ordersMapper.getOrdersById(ordersId);
		if (found != null && found.getCheckedAt() != null) {
			throw new OrdersException(ExceptionCode.ALREADY_CHECKED_ORDER);
		}
		ordersMapper.check(user.getUserId(), ordersId);

		Orders orders = ordersMapper.getOrdersById(ordersId);

		// 본부 처리 내역
		hqProcessHistoryService.toHqProcessHistory(orders.getFranchiseId(), "1", user.getUserId(),
				ordersId);

	}

	@Transactional(readOnly = true)
	public byte[] excelDownload(FindOrdersReq req) throws IOException {
		req.setExcel(true);
		applyOrdersListOrderBy(req);
		List<FindOrdersData> findOrdersDataList = ordersMapper.findOrdersRes(req);

		// Format customer names for each order
		for (FindOrdersData orderData : findOrdersDataList) {
			if (orderData.getCustomerNames() != null && !orderData.getCustomerNames().trim().isEmpty()) {
				orderData.setCustomerNames(formatCustomerNames(orderData.getCustomerNames()));
			}
		}

		// ExcelBuilder 사용
		ExcelUtils.ExcelBuilder builder = ExcelUtils.createExcelBuilder("주문 목록");

		// 헤더 설정
		String[] headers = {
				"순번", "주문번호", "주문일시", "지점명", "고객명",
				"주문상품", "담당자", "주문상태", "제조사 확인상태", "확인일시", "확인자"
		};
		builder.createHeaders(headers);

		// 데이터 행 추가
		int i = 1;
		for (FindOrdersData order : findOrdersDataList) {
			Object[] rowData = {
					i++,
					order.getOrderCode(),
					order.getCreatedAt() != null ? order.getCreatedAt() : order.getOrdersAt(),
					order.getCenterName(),
					order.getCustomerNames(),
					order.getOrderProductSummary(),
					order.getManagerName(),
					convertOrderStatus(order),
					formatManufacturerCheckStatus(order),
					order.getManufacturerCheckedAt() != null ? order.getManufacturerCheckedAt() : "미확인",
					order.getManufacturerCheckedByName() != null ? order.getManufacturerCheckedByName() : ""
			};
			builder.addDataRow(rowData);
		}

		// 열 너비 자동 조정 후 빌드
		return builder.autoSizeColumns().build();
	}

	/**
	 * 제조사 확인상태 문자열 생성 (엑셀용)
	 */
	private String formatManufacturerCheckStatus(FindOrdersData order) {
		Integer total = order.getTotalItemCount();
		if (total == null || total == 0) {
			return "-";
		}
		int processed = order.getProcessedCount() != null ? order.getProcessedCount() : 0;
		int hold = order.getHoldCount() != null ? order.getHoldCount() : 0;
		int canceled = order.getCanceledCount() != null ? order.getCanceledCount() : 0;
		int unviewed = order.getUnviewedCount() != null ? order.getUnviewedCount() : 0;
		return "접수 " + processed + " / 보류 " + hold + " / 취소 " + canceled + " / 미확인 " + unviewed;
	}

	/**
	 * 주문 상태 코드를 한글로 변환
	 */
	private String convertOrderStatus(FindOrdersData order) {
		if ("1".equals(order.getStatus())) {
			return "주문완료";
		} else if ("2".equals(order.getStatus())) {
			return "입고완료";
		} else if ("3".equals(order.getStatus())) {
			return "주문취소";
		} else if (order.getOrdersStatusDetail() != null) {
			return order.getOrdersStatusDetail();
		} else {
			return order.getStatus() != null ? order.getStatus() : "";
		}
	}


	public HqInvoiceReq buildHqInvoiceReqFromItem(OrdersItem item, Long franchiseId, Long ordersId,
			LocalDate invoiceDate, Integer userId, String remark) {
		HqInvoiceReq req = new HqInvoiceReq();
		req.setFranchiseId(franchiseId.intValue());
		req.setOrdersId(ordersId);
		req.setUserId(userId);
		req.setDirectInsertFlag(false);

//		 1. 주문
		req.setType("1");
		req.setBrand(item.getManufacturerName());
		req.setContent(item.getProductName());

		int qty = (item.getQuantity() == null || item.getQuantity() <= 0) ? 1 : item.getQuantity();
		long amount = (item.getPurchaseTotalPrice() != null)
				? item.getPurchaseTotalPrice()
				: ((item.getPurchaseUnitPrice() != null) ? item.getPurchaseUnitPrice() * qty : 0L);

		req.setQuantity(qty);
		req.setAmount(amount);

		req.setInvoiceDate(invoiceDate);
		req.setOrdersId(item.getOrdersId()); // 어떤 주문에서 유래했는지 연결
		req.setOrdersItemId(item.getOrdersItemId());
		req.setTaxType(  // HqInvoice가 Integer taxType이면 int로 매핑
				"2".equals(toTaxCode(item.getTaxType())) ? 2 : 1
		);
		// 필요한 부가 필드(remark, mgtKey 등)도 여기서 채워넣기
		req.setRemark(remark);

		return req;
	}


	/** 체험 experience_detail.side 저장용 — 주문 earSide(R/L)를 Rt/Lt로 통일 */
	private static String normalizeExperienceEarSide(String earSide) {
		if (earSide == null || earSide.isBlank() || "-".equals(earSide)) {
			return "";
		}
		return switch (earSide) {
			case "R" -> "Rt";
			case "L" -> "Lt";
			default -> earSide;
		};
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
}


