package com.hanahearing.sale.service;

import static com.hanahearing.common.utils.FranchiseCodeUtils.isDirectOwnedCenter;
import static com.hanahearing.common.utils.FranchiseCodeUtils.resolveHearingAidContractReportPath;
import static com.hanahearing.common.utils.StringProcessingUtils.formatPhoneNumber;
import static com.hanahearing.filemanagement.manager.CommonFileManager.deleteFile;
import static com.hanahearing.filemanagement.manager.CommonFileManager.getFileExtension;
import static com.hanahearing.filemanagement.manager.CommonFileManager.getFileUrl;
import static com.hanahearing.filemanagement.manager.CommonFileManager.saveFile;
import static com.hanahearing.van.util.RequestPaymentUtil.cancelPaymentStatusCodeChecker;
import static com.hanahearing.van.util.RequestPaymentUtil.requestPaymentStatusCodeChecker;

import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.common.utils.PromotionPriceApplicator;
import com.hanahearing.common.valid.UserFranchiseAccess;
import com.hanahearing.customer.dto.ChargeRes;
import com.hanahearing.customer.dto.CustomerRes;
import com.hanahearing.customer.dto.UpdateCustomerTypeEnum;
import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.customer.service.servicejourney.integration.SaleExperiencePdfPrintJourneyHook;
import com.hanahearing.domain.CustomerAddress;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.FranchiseAligoInfo;
import com.hanahearing.domain.Inventory;
import com.hanahearing.domain.OrdersItem;
import com.hanahearing.domain.ProductDetailView;
import com.hanahearing.domain.User;
import com.hanahearing.domain.UserFile;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.experience.dto.model.ExperienceDetailData;
import com.hanahearing.experience.dto.model.ExperienceDetailItemData;
import com.hanahearing.experience.service.ExperienceService;
import com.hanahearing.filemanagement.Service.CommonFileService;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.franchise.service.FranchiseService;
import com.hanahearing.incoming.mapper.IncomingMapper;
import com.hanahearing.inventory.mapper.InventoryMapper;
import com.hanahearing.inventory.service.InventoryService;
import com.hanahearing.orders.mapper.OrdersMapper;
import com.hanahearing.orders.strategy.FranchisePriceStrategy;
import com.hanahearing.product.mapper.ProductMapper;
import com.hanahearing.returns.dto.model.InsertReturnsItemData;
import com.hanahearing.returns.dto.request.InsertReturnsReq;
import com.hanahearing.returns.service.ReturnsService;
import com.hanahearing.sale.dto.model.InsertSaleItemData;
import com.hanahearing.sale.dto.model.PresaleItemData;
import com.hanahearing.sale.dto.model.RefundSaleItemData;
import com.hanahearing.sale.dto.model.SaleCardData;
import com.hanahearing.sale.dto.model.SaleDetailData;
import com.hanahearing.sale.dto.model.SaleDetailItemData;
import com.hanahearing.sale.dto.model.SaleDetailPayData;
import com.hanahearing.sale.dto.model.SaleFileData;
import com.hanahearing.sale.dto.model.SaleListItemData;
import com.hanahearing.sale.dto.model.UpdateSaleBasicData;
import com.hanahearing.sale.dto.model.UpdateSaleItemData;
import com.hanahearing.sale.dto.request.CancelSalePaymentReq;
import com.hanahearing.sale.dto.request.GetSaleListReq;
import com.hanahearing.sale.dto.request.InsertSaleReq;
import com.hanahearing.sale.dto.request.RefundSaleReq;
import com.hanahearing.sale.dto.request.RequestMobileSalePaymentCheckReq;
import com.hanahearing.sale.dto.request.RequestSalePaymentReq;
import com.hanahearing.sale.dto.request.UpdateSalePaymentPayDateReq;
import com.hanahearing.sale.dto.request.UpdateSaleReq;
import com.hanahearing.sale.dto.response.GetPresaleListRes;
import com.hanahearing.sale.dto.response.GetSaleDetailRes;
import com.hanahearing.sale.dto.response.GetSaleListRes;
import com.hanahearing.sale.dto.response.GetSaleTotalPricePerStatusRes;
import com.hanahearing.sale.mapper.SaleMapper;
import com.hanahearing.sms.SmsUtil;
import com.hanahearing.sms.scheduled.service.SmsScheduledService;
import com.hanahearing.user.mapper.UserMapper;
import com.hanahearing.user.service.UserService;
import com.hanahearing.van.dto.model.InsertSalesPurchaseHistoryData;
import com.hanahearing.van.dto.model.PaymentItemData;
import com.hanahearing.van.dto.model.RequestPaymentReceiveData;
import com.hanahearing.van.service.RequestPaymentService;
import java.awt.Color;
import java.awt.Graphics2D;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.math.BigDecimal;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.sql.Timestamp;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicReference;
import java.util.stream.Collectors;
import javax.imageio.ImageIO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperCompileManager;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.JasperReport;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.export.JRGraphics2DExporter;
import net.sf.jasperreports.export.SimpleExporterInput;
import net.sf.jasperreports.export.SimpleGraphics2DExporterOutput;
import net.sf.jasperreports.export.SimpleGraphics2DReportConfiguration;
import net.sf.jasperreports.export.SimpleOutputStreamExporterOutput;
import net.sf.jasperreports.pdf.JRPdfExporter;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Slf4j
@Service
@RequiredArgsConstructor
public class SaleService {

	private final ProductMapper productMapper;
	private final SaleMapper saleMapper;
	private final UserMapper userMapper;
	private final RequestPaymentService requestPaymentService;
	private final CustomerService customerService;
	private final FranchiseService franchiseService;
	private final CommonFileService commonFileService;
	private final ReturnsService returnsService;
	private final InventoryService inventoryService;
	private final UserService userService;
	private final SmsScheduledService smsScheduledService;
	private final FranchiseMapper franchiseMapper;
	private final SmsUtil smsUtil;
	private final InventoryMapper inventoryMapper;
	private final IncomingMapper incomingMapper;
	private final OrdersMapper ordersMapper;
	private final ExperienceService experienceService;
	private final SaleExperiencePdfPrintJourneyHook pdfPrintJourneyHook;

	// 고객 관리 가운데 탭 카드 조회하는 로직
	public List<SaleCardData> getSaleForCustomerMiddleCard(GetCustomerMiddleCardReq req) {
		List<SaleCardData> saleCardList = saleMapper.getSaleForCustomerMiddleCard(req);

		// 보청기 상품 정보 불러오기
		saleCardList.forEach(saleCard ->
				{
					saleCard.getItemDataList().forEach(item -> item.setProductDetailData(
							productMapper.findProductInfoByProductId(item.getProductId())
					));

					SaleDetailPayData payData = saleMapper.getSalePaySumBySaleId(
							saleCard.getBasicData().getSaleId());
					List<PaymentItemData> payItemDataList = saleMapper.getSalePayItemBySaleId(
							saleCard.getBasicData().getSaleId());
					if (payData != null) {
						payData.setPayItemDataList(payItemDataList);
					}

					saleCard.setPayData(payData);
				}
		);

		return saleCardList;
	}

	/** 판매 목록 sortBy → SQL (화이트리스트) */
	private static final Map<String, String> SALE_LIST_SORT = Map.of(
			"saleNumber", ListSortUtils.text("merged.sale_number"),
			"productName", ListSortUtils.text("merged.product_name"),
			"customerName", ListSortUtils.text(
					"COALESCE(NULLIF(TRIM(merged.customer_alias), ''), merged.customer_name)"),
			"count", "merged.count",
			"price", "merged.price",
			"saleDate", "merged.sale_date",
			"saleStatus", "merged.sale_status");

	public GetSaleListRes getSaleList(GetSaleListReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				SALE_LIST_SORT,
				"merged.sale_date DESC, merged.sale_id DESC NULLS LAST, merged.experience_id DESC NULLS LAST"));
		List<SaleListItemData> datas = saleMapper.getSaleList(req);
		Long total = saleMapper.getSaleListCount(req);
		Long totalPrice = saleMapper.getTotalSalePrice(req);

		return GetSaleListRes.builder()
				.datas(datas)
				.total(total)
				.totalPrice(totalPrice)
				.build();
	}

	public GetSaleDetailRes getSaleDetail(Long saleId) {
		return getSaleDetail(saleId, null);
	}

	/**
	 * experienceId 쿼리가 있으면 체험 건을 GetSaleDetailRes 형태로 조회하고, 없으면 일반 판매 상세를 조회한다.
	 */
	public GetSaleDetailRes getSaleDetail(Long saleId, Long experienceId) {
		if (experienceId != null && experienceId > 0) {
			return buildSaleDetailFromExperience(experienceId);
		}
		return loadSaleDetailBySaleId(saleId);
	}

	private GetSaleDetailRes loadSaleDetailBySaleId(Long saleId) {
		GetSaleDetailRes data = saleMapper.getSaleDetailBySaleId(saleId);

		if (data == null) {
			throw new CommonException(ExceptionCode.SALE_FAILED_GET_DETAIL);
		}

		data.getItemDataList().forEach(item -> item.setProductDetailData(
				productMapper.findProductInfoByProductId(item.getProductId())
		));

		SaleDetailPayData payData = saleMapper.getSalePaySumBySaleId(
				data.getBasicData().getSaleId());
		List<PaymentItemData> payItemDataList = saleMapper.getSalePayItemBySaleId(
				data.getBasicData().getSaleId());
		if (payData != null) {
			payData.setPayItemDataList(payItemDataList);
		}

		data.setPayData(payData);
		data.setDetailSource("SALE");
		data.setExperienceId(null);

		return data;
	}

	/**
	 * 체험 상세를 판매 상세 조회와 동일 DTO로 변환 (판매조회 상세 화면 공용)
	 */
	private GetSaleDetailRes buildSaleDetailFromExperience(Long experienceId) {
		ExperienceDetailData ex = experienceService.getExperienceDetail(experienceId);
		if (ex == null || ex.getExperienceId() == null) {
			throw new CommonException(ExceptionCode.SALE_FAILED_GET_DETAIL);
		}

		long totalItemAmount = Optional.ofNullable(ex.getItemDataList())
				.orElseGet(Collections::emptyList)
				.stream()
				.mapToLong(it -> it.getPayAmount() != null ? it.getPayAmount() : 0L)
				.sum();

		List<SaleDetailItemData> saleItems = new ArrayList<>();
		for (ExperienceDetailItemData it : Optional.ofNullable(ex.getItemDataList())
				.orElseGet(Collections::emptyList)) {
			saleItems.add(mapExperienceItemToSaleDetailItem(it, ex.getExperienceId()));
		}

		SaleDetailData basic = SaleDetailData.builder()
				.saleId(null)
				.saleCode("T" + ex.getExperienceId())
				.saleStatus(resolveExperienceSaleStatus(ex))
				.customerId(ex.getCustomerId())
				.customerName(ex.getCustomerName())
				.customerBirth("")
				.customerPhoneNumber("")
				.franchiseId(ex.getFranchiseId() != null ? ex.getFranchiseId().intValue() : 0)
				.franchiseName(ex.getFranchiseName())
				.saleDate(pickExperienceSaleDateString(ex))
				.managerId(ex.getManagerId() != null ? ex.getManagerId().intValue() : null)
				.managerName(ex.getManagerName())
				.deliveryDate(null)
				.isDelivered(Boolean.TRUE.equals(ex.getIsDelivered()))
				.deliveredDate(ex.getDeliveredAt())
				.signatureOriginal(null)
				.signatureUploaded(null)
				.isApplied(false)
				.appliedDate(null)
				.signatureApplyOriginal(null)
				.signatureApplyUploaded(null)
				.comment(ex.getRemark())
				.createdDate(ex.getCreatedAt())
				.build();

		SaleDetailPayData payData = buildExperiencePayData(ex, totalItemAmount);

		return GetSaleDetailRes.builder()
				.saleId(null)
				.basicData(basic)
				.itemDataList(saleItems)
				.payData(payData)
				.detailSource("EXPERIENCE")
				.experienceId(ex.getExperienceId())
				.build();
	}

	private static String resolveExperienceSaleStatus(ExperienceDetailData ex) {
		if (ex.getCanceledAt() != null) {
			return "CANCELED";
		}
		if (ex.getSaleAt() != null) {
			return "PAID";
		}
		return "INPROGRESS";
	}

	private static String pickExperienceSaleDateString(ExperienceDetailData ex) {
		LocalDateTime dt = ex.getSaleAt() != null ? ex.getSaleAt()
				: ex.getPaidAt() != null ? ex.getPaidAt() : ex.getCreatedAt();
		if (dt == null) {
			return "";
		}
		return dt.format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
	}

	private SaleDetailItemData mapExperienceItemToSaleDetailItem(ExperienceDetailItemData src,
			Long experienceId) {
		String payStr = src.getPayAmount() != null ? String.valueOf(src.getPayAmount()) : "0";
		return SaleDetailItemData.builder()
				.saleDetailId(src.getExperienceDetailId())
				.saleId(null)
				.productCode(Optional.ofNullable(src.getProductDetailData())
						.map(p -> p.getProductCode())
						.orElse(null))
				.manufacturer(Optional.ofNullable(src.getProductDetailData())
						.map(p -> p.getManufacturerName())
						.orElse(null))
				.productId(src.getProductId())
				.productCategory(Optional.ofNullable(src.getProductDetailData())
						.map(p -> p.getCategoryName())
						.orElse(null))
				.productName(src.getProductName())
				.inventoryId(src.getInventoryId())
				.serialNumber(src.getSerialNumber())
				.inventoryStatusIncoming(null)
				.inventoryStatusSale(null)
				.inventoryType(src.getInventoryType())
				.side(src.getSide())
				.payAmount(payStr)
				.warrantyPeriod(src.getWarrantyPeriod())
				.color(src.getColor())
				.taxType(src.getTaxType())
				.productDetailData(src.getProductDetailData())
				.experienceId(experienceId)
				.build();
	}

	private static SaleDetailPayData buildExperiencePayData(ExperienceDetailData ex,
			long totalItemAmount) {
		List<PaymentItemData> items = ex.getPaymentItemInfo() != null
				? new ArrayList<>(ex.getPaymentItemInfo())
				: new ArrayList<>();
		long paid = items.stream()
				.filter(p -> p != null && !p.isPayStatus())
				.mapToLong(p -> p.getPayAmount() != null ? p.getPayAmount() : 0L)
				.sum();
		long unpaid = totalItemAmount - paid;
		return SaleDetailPayData.builder()
				.totalAmount(String.valueOf(totalItemAmount))
				.paidAmount(String.valueOf(paid))
				.unpaidAmount(String.valueOf(unpaid))
				.payItemDataList(items)
				.build();
	}

	@Transactional
	public Long insertSaleDetail(User user, InsertSaleReq req) {
		// user 정보에서 담당자 세팅
		req.getBasicData().setManagerId(Long.valueOf(user.getUserId()));

		// 판매 건(본문) insert
		Long result = saleMapper.insertSaleDetail(req.getBasicData());

		if (result == 1) {
			req.getItemDataList().forEach(item -> {
				item.setSaleId(req.getBasicData().getSaleId());

				// 판매 품목 개별 건 insert
				Long result2 = saleMapper.insertSaleDetailItem(item);

				if (result2 == 1) {
					// 재고가 할당된 경우만 상태 변경 (선결제는 NULL이므로 스킵)
					if (item.getInventoryId() != null) {
						// 판매 품목 insert된 개별 건 방향 update
						inventoryService.updateInventorySide(item.getInventoryId(), item.getSide());
						inventoryMapper.updateSerialNumber(item.getInventoryId(), item.getSerialNumber());
						inventoryMapper.updateColor(item.getInventoryId(), item.getColor());

						// 판매 품목 재고 판매 대기 상태로 변경
						inventoryService.updateInventorySaleStatus(item.getInventoryId(), 2);
					} else {
						// 기타품목(99999999, 99999998) 판매 시 자동으로 Inventory 생성
						if (isMiscItem(item.getProductId())) {
							log.info("기타품목 판매 감지 - 자동 Inventory 생성 시작 - productId: {}, saleId: {}",
									item.getProductId(), item.getSaleId());

							// Inventory 자동 생성
							Inventory newInventory = createMiscInventory(
									req.getBasicData().getFranchiseId().intValue(),
									item.getProductId(),
									item.getSide(),
									item.getColor()
							);

							inventoryMapper.insertInventory(newInventory);
							log.info("기타품목 Inventory 생성 완료 - inventoryId: {}, productId: {}",
									newInventory.getInventoryId(), item.getProductId());

							// 생성된 inventory_id를 sale_detail·메모리에 연결 (미연결 시 취소해도 고아 재고 잔존)
							item.setInventoryId(newInventory.getInventoryId().longValue());
							saleMapper.updateSaleDetailInventoryId(
									item.getSaleDetailId(), newInventory.getInventoryId());

							// 판매 대기 상태로 변경
							inventoryService.updateInventorySaleStatus(newInventory.getInventoryId().longValue(),
									2);
						} else {
							// 선결제 품목 등록
							log.info("선결제 품목 등록 - saleId: {}, productId: {}, saleDetailId: {}",
									item.getSaleId(), item.getProductId(), item.getSaleDetailId());
						}
					}
				} else {
					throw new CommonException(ExceptionCode.SALE_FAILED_INSERT_DETAIL);
				}
			});
		} else {
			throw new CommonException(ExceptionCode.SALE_FAILED_INSERT_DETAIL);
		}

		return req.getBasicData().getSaleId();
	}

	/**
	 * 기타품목 여부 판단 (과세 99999999 / 배터리·영세 99999998)
	 */
	private boolean isMiscItem(Long productId) {
		return productId != null && (productId == 99999999L || productId == 99999998L);
	}

	/** 기타판매 자동생성 재고를 반품 완료(5)로 닫음 — 목록 비가용, 이력 유지 */
	private void closeMiscInventory(Long inventoryId) {
		if (inventoryId == null) {
			return;
		}
		Inventory inventory = inventoryMapper.getInventoryById(inventoryId);
		if (inventory == null || !isMiscItem(
				inventory.getProductId() != null ? inventory.getProductId().longValue() : null)) {
			return;
		}
		// 5: 반품 완료 (목록 isIncludePending에서 제외)
		inventoryService.updateInventorySaleStatus(inventoryId, 5);
		log.info("기타판매 Inventory 반품 완료 처리 - inventoryId: {}, productId: {}",
				inventoryId, inventory.getProductId());
	}

	/**
	 * 판매 취소 시 orders_item.sale_detail_id를 NULL로 끊는다.
	 * ReturnsService 제조사 취소 재연결과 같은 매퍼를 사용한다.
	 * 기타판매 재고를 반품완료(5)로 닫는 경로는 변경하지 않는다.
	 */
	private void clearOrdersItemSaleDetailLinkOnRefund(GetSaleDetailRes saleDetailRes) {
		if (saleDetailRes == null || saleDetailRes.getItemDataList() == null) {
			return;
		}
		for (SaleDetailItemData item : saleDetailRes.getItemDataList()) {
			if (item == null || item.getSaleDetailId() == null) {
				continue;
			}
			OrdersItem ordersItem = ordersMapper.findOrdersItemBySaleDetailId(item.getSaleDetailId());
			if (ordersItem == null || ordersItem.getOrdersItemId() == null) {
				continue;
			}
			ordersMapper.clearSaleDetailIdFromOrdersItem(ordersItem.getOrdersItemId());
			log.info("판매 취소 - orders_item.sale_detail_id 연결 해제, saleDetailId={}, ordersItemId={}",
					item.getSaleDetailId(), ordersItem.getOrdersItemId());
		}
	}

	/**
	 * 기타품목 Inventory 생성
	 */
	private Inventory createMiscInventory(Integer franchiseId, Long productId,
			String side, String color) {
		return Inventory.builder()
				.franchiseId(franchiseId)
				.productId(productId.intValue())
				.earSide(side)
				.color(color)
				.inventoryStatusIncoming("2")  // 입고 완료
				.inventoryStatusSale(1)        // 판매 가능 (곧바로 2로 변경됨)
				.inventoryType("1")            // 정상
				.serialNumber("")              // 빈 문자열
				.remarks(getRemarksForMiscItem(productId))
				.incomingId(null)              // 입고번호 없음
				.ordersItemId(null)            // 주문 품목 없음
				.build();
	}

	/**
	 * 기타품목별 비고 생성
	 */
	private String getRemarksForMiscItem(Long productId) {
		if (productId == 99999999L) {
			return "기타판매 과세 - 주문/입고 프로세스 제외";
		} else if (productId == 99999998L) {
			return "기타판매 영세(배터리) - 주문/입고 프로세스 제외";
		}
		return "기타판매 - 주문/입고 프로세스 제외";
	}

	@Transactional
	public String requestSalePayment(RequestSalePaymentReq req) {
		// 단말기 응답 데이터
		RequestPaymentReceiveData requestPaymentReceiveData =
				req.getRequestPaymentReceiveData();

		// 단말기 응답 에러 처리
		if (req.getPaymentType().equals(1)) {
			// 결제 요청 결과 예외 처리
			requestPaymentStatusCodeChecker(requestPaymentReceiveData);
		}

		GetSaleDetailRes getSaleDetailRes = getSaleDetail(req.getSaleId());

		// 결제 금액 검증
		// 이미 결제된 금액 계산 (취소되지 않은 결제만)
		Double paidPrice = getSaleDetailRes.getPayData().getPayItemDataList().stream()
				.filter(x -> !x.isPayStatus())  // 취소되지 않은 결제만
				.mapToDouble(PaymentItemData::getPayAmount)
				.sum();
		BigDecimal paidPriceBd = BigDecimal.valueOf(paidPrice);

		// item 판매가 합계(백엔드 기준 최종 판매금액 후보)
		Double totalPrice = getSaleDetailRes.getItemDataList().stream()
				.mapToDouble(
						item -> item.getPayAmount() != null ? Double.parseDouble(item.getPayAmount()) : 0D)
				.sum();
		BigDecimal totalPriceBd = BigDecimal.valueOf(totalPrice);

		// 현재 결제하려는 금액
		Double currentPrice = req.getPaidAmount();
		BigDecimal currentPriceBd = BigDecimal.valueOf(currentPrice);

		// 미수금 계산
		BigDecimal unpaidPriceBd = totalPriceBd.subtract(paidPriceBd);

		if (currentPriceBd.compareTo(unpaidPriceBd) > 0) {
			throw new CommonException(ExceptionCode.SALE_PAYMENT_AMOUNT_EXCEEDS_UNPAID);
		}

		// req 생성
		Long franchiseId = Long.valueOf(getSaleDetailRes.getBasicData().getFranchiseId());
		Integer type = 2;
		String details = "판매";

		String name =
				(getSaleDetailRes.getBasicData().getCustomerAlias() == null || getSaleDetailRes.getBasicData().getCustomerAlias().isBlank())
						? getSaleDetailRes.getBasicData().getCustomerName() : getSaleDetailRes.getBasicData().getCustomerAlias();
		String content = name
				+ " "
				+ getSaleDetailRes.getItemDataList().get(0).getProductName()
				+ (getSaleDetailRes.getItemDataList().size() > 1
				? " 외 " + (getSaleDetailRes.getItemDataList().size() - 1) + "개 판매"
				: " 판매");
		String refTableName = "sale";
		Long refTablePk = req.getSaleId();
		Double totalAmount = req.getPaidAmount();
		Timestamp occurredAt = Timestamp.valueOf(LocalDateTime.now());
		// 결제 방법 - 1: 신용카드, 2: 현금
		Integer paymentType = req.getPaymentType();
		Integer registeredBy = req.getRegisteredBy();
		String installmentMonth = req.getInstallmentMonth();
		String approvalNo = Optional.ofNullable(requestPaymentReceiveData)
				.map(RequestPaymentReceiveData::getApprovalNumber)
				.orElse(null);
		String uniqueNo = Optional.ofNullable(requestPaymentReceiveData)
				.map(RequestPaymentReceiveData::getUniqueTransactionId)
				.orElse(null);

		InsertSalesPurchaseHistoryData insertSalesPurchaseHistoryData = InsertSalesPurchaseHistoryData.builder()
				.franchiseId(franchiseId)
				.type(type)
				.details(details)
				.content(content)
				.refTableName(refTableName)
				.refTablePk(refTablePk)
				.totalAmount(totalAmount)
				.occurredAt(occurredAt)
				.paymentType(paymentType)
				.registeredBy(registeredBy)
				.installmentMonth(installmentMonth)
				.approvalNo(approvalNo)
				.uniqueNo(uniqueNo)
				.paidAmountNoTax(req.getPaidAmountNoTax())
				.paidAmountTax(req.getPaidAmountTax())
				.build();

		// 판매 히스토리 삽입
		Long result = requestPaymentService.insertSalesPurchaseHistory(insertSalesPurchaseHistoryData);

		// 히스토리 삽입 후 결제된 금액 및 미납금 등에 따라 판매 건 상태 변경
		if (result == 1) {
			Double totalPayAmount = Double.valueOf(getSaleDetailRes.getPayData().getTotalAmount());
			Double paidAmount = Double.valueOf(getSaleDetailRes.getPayData().getPaidAmount());
			Double currentPayingAmount = req.getPaidAmount();

			// 결제된 금액 + 현재 결제한 금액이 결제해야 될 금액보다 크거나 같은 경우
			if (paidAmount + currentPayingAmount >= totalPayAmount) {
				// 결제 완료 처리
				Long result2 = saleMapper.updateSaleDetailSaleStatus(req.getSaleId(), "PAID");

				if (result2 != 1) {
					throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
				}

				// 판매 품목들 재고 상태 다 판매 완료(3) 상태로 돌리기 (선결제 제외)
				getSaleDetailRes.getItemDataList()
						.forEach(item -> {
							if (item.getInventoryId() != null) {
								inventoryService.updateInventorySaleStatus(item.getInventoryId(), 3);
							}
						});

				// 고객 기본정보 > 고객 구분 구매로 변경
				// 보유 보청기에 추가
				customerService.updateCustomerTypeInSale(getSaleDetailRes.getBasicData().getCustomerId(),
						UpdateCustomerTypeEnum.SALE, getSaleDetailRes.getItemDataList());

				FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);

				if (franchiseAligoInfo != null) {
					// 판매 결제 완료 시 30개월 동안 6개월 마다 점검 문자 전송
					// 판매 품목 중 보청기가 있을 때만 점검 문자 전송
					if (getSaleDetailRes.getItemDataList().stream()
							.anyMatch(item -> Objects.equals(item.getProductDetailData().getCategoryId(), 1))) {
						smsScheduledService.sendSmsBySale(
								getSaleDetailRes.getBasicData().getCustomerId(),
								getSaleDetailRes.getBasicData().getFranchiseId().longValue(),
								getSaleDetailRes.getBasicData().getSaleId(),
								getSaleDetailRes.getBasicData().getSaleDate(),
								req.getIsSkipSend()
						);
					}

					// 보증 만료 문자는 판매일시가 아니라, 이번 완납을 만든 결제의 일시를 기준으로 예약한다.
					String warrantyBaseAt = resolveFullPaymentAtText(
							req.getSaleId(),
							sumSaleItemPayAmount(getSaleDetailRes.getItemDataList()));
					log.info(
							"판매 완납. 보증 문자 기준 일시를 완납 결제로 사용합니다. saleId={}, warrantyBaseAt={}",
							req.getSaleId(), warrantyBaseAt);
					scheduleSaleWarrantySms(getSaleDetailRes, warrantyBaseAt, req.getIsSkipSend());
				}
			}

			// 결제된 금액 + 현재 결제한 금액이 결제해야 될 금액보다 작은 경우
			else if (paidAmount + currentPayingAmount < totalPayAmount) {
				// 결제 중 처리
				Long result2 = saleMapper.updateSaleDetailSaleStatus(req.getSaleId(), "INPROGRESS");

				if (result2 != 1) {
					throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
				}
			}

			return "결제되었습니다.";
		} else {
			throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
		}
	}

	@Transactional
	public String cancelSalePayment(CancelSalePaymentReq req) {
		Long saleId = req.getSaleId();
		Long salesPurchaseHistoryId = req.getSalesPurchaseHistoryId();
		String paymentType = req.getPaymentType();
		RequestPaymentReceiveData requestPaymentReceiveData = req.getRequestPaymentReceiveData();

		GetSaleDetailRes getSaleDetailRes = getSaleDetail(saleId);
		List<PaymentItemData> payItemDataList = getSaleDetailRes.getPayData()
				.getPayItemDataList();

		// salesPurchaseHistoryId인 히스토리가 목록에 없으면 에러
		if (payItemDataList.stream().noneMatch(p -> Objects.equals(
				p.getSalesPurchaseHistoryId(), salesPurchaseHistoryId))) {
			throw new CommonException(ExceptionCode.NICE_VAN_FAILED_CANCEL_BY_UNKNOWN_ERROR);
		}
		// 신용카드 건 결제 취소 결과 예외 처리
		else if (paymentType.equals("1")) {
			cancelPaymentStatusCodeChecker(requestPaymentReceiveData);
		}

		// 이후 결제 취소 진행
		Long result = requestPaymentService.deleteSaleHistory(salesPurchaseHistoryId, 22,
				req.getIsCancelSkipVan(), req.getUserId());

		if (result == 1) {
			GetSaleDetailRes getSaleDetailRes2 = getSaleDetail(saleId);
			List<PaymentItemData> payItemDataList2 = getSaleDetailRes2.getPayData()
					.getPayItemDataList();

			// 취소 후 결제 히스토리 모두 결제 취소 상태라면 판매 상태 PENDING으로 변경
			if (payItemDataList2.stream().allMatch(PaymentItemData::isPayStatus)) {
				Long result2 = saleMapper.updateSaleDetailSaleStatus(saleId, "PENDING");

				if (result2 != 1) {
					throw new CommonException(ExceptionCode.NICE_VAN_FAILED_CANCEL_BY_UNKNOWN_ERROR);
				}
			}
			// 취소 후 결제 히스토리 일부만 결제 취소 상태라면 판매 상태 INPROGRESS로 변경
			else if (payItemDataList2.stream().anyMatch(PaymentItemData::isPayStatus)) {
				Long result2 = saleMapper.updateSaleDetailSaleStatus(saleId, "INPROGRESS");

				if (result2 != 1) {
					throw new CommonException(ExceptionCode.NICE_VAN_FAILED_CANCEL_BY_UNKNOWN_ERROR);
				}
			}

			// 해당 판매 건에서 선택된 모든 재고 판매 대기(2) 상태로 돌리기 (선결제 제외)
			getSaleDetailRes2.getItemDataList()
					.forEach(item -> {
						if (item.getInventoryId() != null) {
							inventoryService.updateInventorySaleStatus(item.getInventoryId(), 2);
						}
					});

			// 고객 기본정보 > 고객 구분 업데이트 및 해당 판매 건의 보유 보청기 제거
			// updateCustomerTypeInSale 내부에서:
			// 1. 다른 결제 완료된 판매 건이 있는지 확인하여 고객 구분을 적절히 업데이트
			// 2. 현재 판매 건의 sale_detail_id로 연결된 보청기만 삭제 (다른 판매 건의 보청기는 유지)
			customerService.updateCustomerTypeInSale(
					getSaleDetailRes2.getBasicData().getCustomerId(),
					UpdateCustomerTypeEnum.SALE_CANCEL,
					getSaleDetailRes.getItemDataList()
			);

			Long franchiseId = saleMapper.getFranchiseIdBySaleId(saleId);

			FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);

			if (franchiseAligoInfo != null) {
//				 결제 취소되면 예약 문자 취소
				cancelSaleSms(req.getSaleId());
				cancelSaleWarrantySms(req.getSaleId());
			}

			return "결제 취소되었습니다.";
		} else {
			throw new CommonException(ExceptionCode.NICE_VAN_FAILED_CANCEL_BY_UNKNOWN_ERROR);
		}
	}

	@Transactional
	public String refundSale(User user, RefundSaleReq req) {
		GetSaleDetailRes getSaleDetailRes = getSaleDetail(req.getSaleId());
		List<PaymentItemData> payItemDataList =
				getSaleDetailRes.getPayData().getPayItemDataList();

		// 결제 취소 되지 않은 건이 있으면 판매 취소 불가능
		if (!payItemDataList.isEmpty()
				&& payItemDataList.stream().anyMatch(x -> x != null && !x.isPayStatus())) {
			throw new CommonException(ExceptionCode.SALE_FAILED_REFUND_BY_NOT_CANCELED_PAYMENT);
		}

		// 인도 완료 건에서 결제 취소되면 인도 취소
		if (getSaleDetailRes.getBasicData().isDelivered()) {
			deliverCancelSale(getSaleDetailRes.getBasicData().getSaleId());
		}

		// 판매 건 상태 변경
		Long result2 = saleMapper.updateSaleDetailSaleStatus(req.getSaleId(), "CANCELED");

		if (result2 != 1) {
			throw new CommonException(ExceptionCode.SALE_FAILED_REFUND);
		}

		// 재고 상태 조절 및 공장 반품 재고 ID 추출하여 반품 등록
		List<RefundSaleItemData> refundSaleItemDataList = req.getRefundSaleItemDataList();

		List<InsertReturnsItemData> returnsItemData = new ArrayList<>();
		List<Long> miscInventoryIdsToClose = new ArrayList<>();

		refundSaleItemDataList.forEach(refundSaleItemData -> {
			Long inventoryId = refundSaleItemData.getInventoryId();

			// 유효성 검증
			if (inventoryId == null) {
				// 선결제 품목: refundType은 null이어야 함
				if (refundSaleItemData.getRefundType() != null) {
					throw new CommonException(ExceptionCode.INVALID_VALUE,
							"선결제 품목은 재고 재등록 방법을 지정할 수 없습니다.");
				}
				log.info("선결제 품목 판매 취소 - 재고 복구 불필요, saleId: {}", req.getSaleId());
				return;
			}

			// 기타판매 자동생성 재고: 재등록/공장반품 없이 반품 완료(5) 처리
			Inventory inventory = inventoryMapper.getInventoryById(inventoryId);
			if (inventory != null && isMiscItem(
					inventory.getProductId() != null ? inventory.getProductId().longValue() : null)) {
				miscInventoryIdsToClose.add(inventoryId);
				log.info("기타판매 품목 판매 취소 - Inventory 반품 완료 예정, inventoryId: {}, saleId: {}",
						inventoryId, req.getSaleId());
				return;
			}

			// 일반 품목: refundType은 1 또는 2여야 함
			if (refundSaleItemData.getRefundType() == null ||
					(refundSaleItemData.getRefundType() != 1 && refundSaleItemData.getRefundType() != 2)) {
				throw new CommonException(ExceptionCode.INVALID_VALUE,
						"재고 재등록 방법을 선택해주세요. (1: 재등록, 2: 공장 반품)");
			}

			// 재고가 할당된 정규 판매 품목만 재고 상태 복구
			inventoryService.updateInventorySaleStatus(inventoryId, 1);

			// 재고 중 공장 반품 건
			if (refundSaleItemData.getRefundType() == 2) {
				returnsItemData.add(InsertReturnsItemData.builder()
						.inventoryId(inventoryId)
						.remark(refundSaleItemData.getRemark())
						.build());
			}
		});

		// 판매 취소 - sale_detail의 inventory_id NULL 처리 후 기타재고 반품 완료
		log.info("판매 취소 - sale_detail의 inventory_id NULL 처리 시작, saleId: {}", req.getSaleId());
		saleMapper.clearSaleDetailInventoryIdBySaleId(req.getSaleId());
		log.info("판매 취소 - sale_detail의 inventory_id NULL 처리 완료, saleId: {}", req.getSaleId());

		// 주문 품목의 sale_detail_id도 끊는다. 남기면 이후 입고/주문결제가 취소 판매를 판매대기로 되돌린다.
		clearOrdersItemSaleDetailLinkOnRefund(getSaleDetailRes);

		miscInventoryIdsToClose.forEach(this::closeMiscInventory);

		// 공장 반품 건이 있으면 반품 등록
		if (!returnsItemData.isEmpty()) {
			InsertReturnsReq insertReturnsReq = InsertReturnsReq.builder()
					.saleId(req.getSaleId())
					.franchiseId(Long.valueOf(getSaleDetailRes.getBasicData().getFranchiseId()))
					.returnsItemData(returnsItemData)
					.returnsType("F")
					.build();

			returnsService.insertReturns(user, insertReturnsReq);
		}

		return "취소되었습니다.";
	}

	@Transactional
	public Long updateSaleDetail(UpdateSaleReq req) {
		UpdateSaleBasicData basicData = req.getBasicData();
		Long saleId = basicData.getSaleId();

		GetSaleDetailRes originalData = getSaleDetail(saleId);
		Long franchiseId = Long.valueOf(originalData.getBasicData().getFranchiseId());
		Long customerId = originalData.getBasicData().getCustomerId();

		List<PaymentItemData> payItemDataList = originalData.getPayData().getPayItemDataList();

		// 결제가 하나라도 있으면: 품목 판매가 합계는 누적 결제액(취소 제외) 미만으로 내릴 수 없음
		long totalPaidAmount = payItemDataList != null
				? payItemDataList.stream()
					.filter(x -> x != null && !x.isPayStatus())
					.mapToLong(p -> p.getPayAmount() != null ? p.getPayAmount() : 0L)
					.sum()
				: 0L;

		long newItemSaleTotal = req.getItemDataList().stream()
				.mapToLong(i -> i.getPayAmount() != null ? i.getPayAmount() : 0L)
				.sum();

		if (totalPaidAmount > 0L && (newItemSaleTotal < totalPaidAmount)) {
			throw new CommonException(ExceptionCode.SALE_PRICE_BELOW_PAID_TOTAL);
		}

		// 판매 건(본문) update
		Long result = saleMapper.updateSaleDetail(basicData);

		if (result != 1) {
			throw new CommonException(ExceptionCode.SALE_FAILED_UPDATE_DETAIL);
		}

		// 보유 보청기 삭제
		customerService.updateCustomerTypeInSale(
				customerId,
				UpdateCustomerTypeEnum.SALE_CANCEL,
				originalData.getItemDataList()
		);

		List<SaleDetailItemData> originalItems = originalData.getItemDataList();
		List<InsertSaleItemData> newItems = req.getItemDataList();

		// 기존 품목들의 saleDetailId 집합
		Set<Long> originalIds = originalItems.stream()
				.map(SaleDetailItemData::getSaleDetailId)
				.collect(Collectors.toSet());

		// 요청 품목들의 saleDetailId 집합 (null 제외)
		Set<Long> newIds = newItems.stream()
				.map(InsertSaleItemData::getSaleDetailId)
				.filter(Objects::nonNull)
				.collect(Collectors.toSet());

		// 1) 새로 추가된 품목: saleDetailId가 null이거나 기존에 없는 ID
		List<InsertSaleItemData> addedItems = newItems.stream()
				.filter(item -> item.getSaleDetailId() == null
						|| !originalIds.contains(item.getSaleDetailId()))
				.toList();

		// 2) 삭제된 품목: 기존에는 있지만 요청에 없는 ID
		List<SaleDetailItemData> deletedItems = originalItems.stream()
				.filter(item -> !newIds.contains(item.getSaleDetailId()))
				.toList();

		// 3) 수정만 된 품목: 양쪽 모두에 존재하는 ID
		List<InsertSaleItemData> updatedItems = newItems.stream()
				.filter(item -> item.getSaleDetailId() != null
						&& originalIds.contains(item.getSaleDetailId()))
				.toList();

		// 삭제할 품목 DB에서 삭제
		// 선결제 품목일 경우 orders_item에서 sale_detail_id 제거
		// 기타판매 품목은 자동생성 재고를 반품 완료(5)로 닫음 (고아 방지)
		if (!deletedItems.isEmpty()) {
			deletedItems.forEach(x -> {
				try {
					// 삭제된 재고 sale 상태(1: 판매 가능)으로 변경
					// 재고가 연결된 경우만 해당
					if (x.getInventoryId() != null) { 
						inventoryService.updateInventorySaleStatus(x.getInventoryId(), 1);
					}
					saleMapper.updateOrdersItemSaleDetailId(x.getSaleDetailId(), null);
					saleMapper.deleteSaleDetailItemBySaleDetailId(x.getSaleDetailId());
					if (x.getInventoryId() != null && isMiscItem(x.getProductId())) {
						closeMiscInventory(x.getInventoryId());
					}
				} catch (Exception e) {
					throw new CommonException(ExceptionCode.SALE_FAILED_UPDATE_DETAIL);
				}
			});
		}

		// 수정할 품목 수정
		if (!updatedItems.isEmpty()) {
			updatedItems.forEach(x -> {
				UpdateSaleItemData item = UpdateSaleItemData.builder()
						.saleDetailId(x.getSaleDetailId())
						.inventoryId(x.getInventoryId())
						.side(x.getSide())
						.serialNumber(x.getSerialNumber())
						.warrantyPeriod(x.getWarrantyPeriod() != null
								? Integer.valueOf(x.getWarrantyPeriod())
								: null)
						.color(x.getColor())
						.payAmount(x.getPayAmount())
						.build();

				try {
					saleMapper.updateSaleDetailItem(item);

					if (item.getInventoryId() != null) {
						if (item.getSerialNumber() != null) {
							inventoryMapper.updateSerialNumber(item.getInventoryId(), item.getSerialNumber());
							incomingMapper.updateCustomerHearingAidSerialByInventory(
									item.getInventoryId().intValue(), item.getSerialNumber());
						}

						if (item.getSide() != null) {
							inventoryService.updateInventorySide(item.getInventoryId(), item.getSide());
							incomingMapper.updateCustomerHearingAidSideByInventory(
									item.getInventoryId().intValue(),
									item.getSide());
						}

						if (item.getColor() != null) {
							inventoryMapper.updateColor(item.getInventoryId(), item.getColor());
						}
					}
				} catch (Exception e) {
					throw new CommonException(ExceptionCode.SALE_FAILED_UPDATE_DETAIL);
				}
			});
		}

		// 신규 품목 DB에 추가
		if (!addedItems.isEmpty()) {
			addedItems.forEach(x -> {
				try {
					x.setSaleId(req.getBasicData().getSaleId());

					// 판매 품목 개별 건 insert
					Long result2 = saleMapper.insertSaleDetailItem(x);

					if (result2 != 1) {
						throw new CommonException(ExceptionCode.SALE_FAILED_UPDATE_DETAIL);
					}

					// 재고(inventory) 및 보유 보청기에 시리얼넘버, 방향, 색상 업데이트
					if (x.getInventoryId() != null) {
						// 삭제된 재고 sale 상태(2: 판매 대기)으로 변경
						inventoryService.updateInventorySaleStatus(x.getInventoryId(), 2);

						if (x.getSerialNumber() != null) {
							inventoryMapper.updateSerialNumber(x.getInventoryId(), x.getSerialNumber());
							incomingMapper.updateCustomerHearingAidSerialByInventory(
									x.getInventoryId().intValue(), x.getSerialNumber());
						}

						if (x.getSide() != null) {
							inventoryService.updateInventorySide(x.getInventoryId(), x.getSide());
							incomingMapper.updateCustomerHearingAidSideByInventory(
									x.getInventoryId().intValue(),
									x.getSide());
						}

						if (x.getColor() != null) {
							inventoryMapper.updateColor(x.getInventoryId(), x.getColor());
						}
					}
				} catch (Exception e) {
					throw new CommonException(ExceptionCode.SALE_FAILED_UPDATE_DETAIL);
				}
			});
		}

		// ====== 이하 결제 완료/취소 처리 ======
		GetSaleDetailRes newData = getSaleDetail(saleId);

		// 품목 변경 시 매출입 내역 content 상품명 갱신
		boolean itemsChanged = !addedItems.isEmpty() || !deletedItems.isEmpty();
		if (!itemsChanged && !updatedItems.isEmpty()) {
			Set<Long> updatedDetailIds = updatedItems.stream()
					.map(InsertSaleItemData::getSaleDetailId).collect(Collectors.toSet());
			Set<Long> updatedInventoryIds = updatedItems.stream()
					.map(InsertSaleItemData::getInventoryId).filter(Objects::nonNull)
					.collect(Collectors.toSet());
			itemsChanged = originalItems.stream()
					.anyMatch(o -> updatedDetailIds.contains(o.getSaleDetailId())
							&& !updatedInventoryIds.contains(o.getInventoryId()));
		}
		if (itemsChanged && newData.getBasicData().getCustomerName() != null) {
			List<String> newProductNames = newData.getItemDataList().stream()
					.map(SaleDetailItemData::getProductName).toList();
			requestPaymentService.updateHistoryContentOnItemChange(
					"sale", saleId, newData.getBasicData().getCustomerName(), newProductNames);
		}

		// 판매가 = 결제금액일 경우 결제 완료 처리
		if (newItemSaleTotal == totalPaidAmount && totalPaidAmount > 0) {
			Long result2 = saleMapper.updateSaleDetailSaleStatus(saleId, "PAID");

			if (result2 != 1) {
				throw new CommonException(ExceptionCode.SALE_FAILED_UPDATE_DETAIL);
			}

			// 판매 품목들 재고 상태 다 판매 완료(3) 상태로 돌리기 (선결제 제외)
			newData.getItemDataList()
					.forEach(item -> {
						if (item.getInventoryId() != null) {
							inventoryService.updateInventorySaleStatus(item.getInventoryId(), 3);
						}
					});

			// 고객 기본정보 > 고객 구분 구매로 변경 및 보유 보청기에 추가
			customerService.updateCustomerTypeInSale(newData.getBasicData().getCustomerId(),
					UpdateCustomerTypeEnum.SALE, newData.getItemDataList());

			FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);
			boolean saleDateUnchanged = Objects.equals(
					originalData.getBasicData().getSaleDate(),
					newData.getBasicData().getSaleDate());

			// 점검 문자(C)는 기존처럼 판매일시가 같을 때만 다시 넣는다.
			if (franchiseAligoInfo != null && saleDateUnchanged) {
				cancelSaleSms(saleId);

				// 판매 결제 완료 시 30개월 동안 6개월 마다 점검 문자 전송
				// 판매 품목 중 보청기가 있을 때만 점검 문자 전송
				if (newData.getItemDataList().stream()
						.anyMatch(item -> Objects.equals(item.getProductDetailData().getCategoryId(), 1))) {
					smsScheduledService.sendSmsBySale(
							newData.getBasicData().getCustomerId(),
							newData.getBasicData().getFranchiseId().longValue(),
							newData.getBasicData().getSaleId(),
							newData.getBasicData().getSaleDate(),
							false
					);
				}
			}

			// 보증 문자(W)는 판매일시가 바뀌어도 건너뛰지 않는다.
			// 완납이 유지되거나 이번 수정으로 성립되면, 보증개월 변경 포함해 완납 결제 일시로 다시 예약한다.
			if (franchiseAligoInfo != null) {
				cancelSaleWarrantySms(saleId);
				String warrantyBaseAt = resolveFullPaymentAtText(
						saleId, sumSaleItemPayAmount(newData.getItemDataList()));
				log.info(
						"판매 수정으로 완납이 유지되거나 성립되어 보증 문자를 다시 예약합니다. saleId={}, warrantyBaseAt={}, saleDateUnchanged={}",
						saleId, warrantyBaseAt, saleDateUnchanged);
				scheduleSaleWarrantySms(newData, warrantyBaseAt, false);
			}
		}

		// ====== 판매가 != 결제금액일 경우 결제 중 상태로 처리 ======
		else if (newItemSaleTotal != totalPaidAmount && totalPaidAmount > 0) {
			// 결제 중 처리
			Long result2 = saleMapper.updateSaleDetailSaleStatus(saleId, "INPROGRESS");

			if (result2 != 1) {
				throw new CommonException(ExceptionCode.SALE_FAILED_UPDATE_DETAIL);
			}

			// 판매 품목들 재고 상태 다 판매 대기(2) 상태로 돌리기 (선결제 제외)
			newData.getItemDataList()
					.forEach(item -> {
						if (item.getInventoryId() != null) {
							inventoryService.updateInventorySaleStatus(item.getInventoryId(), 2);
						}
					});

			FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);

			if (franchiseAligoInfo != null) {
				cancelSaleSms(saleId);
				cancelSaleWarrantySms(saleId);
			}
		}

		return saleId;
	}

	@Transactional
	public String deliverSale(Long saleId, MultipartFile signature) {
		GetSaleDetailRes getSaleDetailRes = getSaleDetail(saleId);

		if (getSaleDetailRes.getItemDataList().stream().anyMatch(x -> Objects.equals(
				x.getInventoryStatusIncoming(), "1"))) {
			throw new CommonException(ExceptionCode.SALE_FAILED_DELIVER_FORBID_INCOMING_INCOMPLETE);
		}

		// 서명 파일 저장
		String key = UUID.randomUUID().toString();
		String url = getFileUrl("sale", saleId);
		saveFile(key, signature, url);

		String ext = "." + getFileExtension(signature.getOriginalFilename());
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy_MM_dd");
		String now = LocalDate.now().format(formatter);
		String orgName = "SALE_SIGN_" + saleId + "_" + now + ext;

		Long result = saleMapper.updateSaleDeliverSignature(saleId, url, key, orgName);

		if (result != 1) {
			throw new CommonException(ExceptionCode.SALE_FAILED_UPDATE_DELIVER_SIGNATURE);
		}

		// 인도 완료 표시
		Long result2 = saleMapper.updateSaleDeliver(saleId, true);

		if (result2 != 1) {
			throw new CommonException(ExceptionCode.SALE_FAILED_UPDATE_DELIVER_SIGNATURE);
		}

		return "인도 완료되었습니다.";
	}

	@Transactional
	public String deliverCancelSale(Long saleId) {
		// 서명 파일 삭제
		SaleFileData deliverData = saleMapper.getSaleDeliverBySaleId(saleId);

		deleteFile(deliverData.getFileKey(), deliverData.getFileOrgname(), deliverData.getFileUrl());

		Long result = saleMapper.deleteSaleDeliver(saleId);

		if (result != 1) {
			throw new CommonException(ExceptionCode.SALE_FAILED_UPDATE_DELIVER_SIGNATURE_CANCEL);
		}

		// 인도 완료 표시 해제
		Long result2 = saleMapper.updateSaleDeliver(saleId, false);

		if (result2 != 1) {
			throw new CommonException(ExceptionCode.SALE_FAILED_UPDATE_DELIVER_SIGNATURE_CANCEL);
		}

		return "인도 취소되었습니다.";
	}

	@Transactional
	public ResponseEntity<List<byte[]>> previewSaleDeliverPrint(User user, Long saleId) {
		try {
			JasperPrint jasperPrint = getSaleDeliverJasperPrint(user, saleId, true);

			List<byte[]> imageBytesList = new ArrayList<>();

			for (int pageIndex = 0; pageIndex < jasperPrint.getPages().size(); pageIndex++) {
				int width = jasperPrint.getPageWidth() * 2;
				int height = jasperPrint.getPageHeight() * 2;

				BufferedImage image = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
				Graphics2D g2 = image.createGraphics();
				g2.setColor(Color.WHITE);
				g2.fillRect(0, 0, width, height);

				JRGraphics2DExporter exporter = new JRGraphics2DExporter();

				SimpleGraphics2DReportConfiguration config = new SimpleGraphics2DReportConfiguration();
				config.setPageIndex(pageIndex);
				config.setZoomRatio(2F);

				exporter.setConfiguration(config);
				exporter.setExporterInput(new SimpleExporterInput(jasperPrint));

				SimpleGraphics2DExporterOutput sg2deo = new SimpleGraphics2DExporterOutput();
				sg2deo.setGraphics2D(g2);
				exporter.setExporterOutput(sg2deo);
				exporter.exportReport();

				try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
					ImageIO.write(image, "png", baos);
					imageBytesList.add(baos.toByteArray());
				} catch (IOException e) {
					throw new RuntimeException(e);
				}
			}

			String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
			String filename = URLEncoder.encode("인도완료증_" + currentDate + ".pdf", StandardCharsets.UTF_8)
					.replaceAll("\\+", "%20");

			String contentDisposition = "inline; filename*=UTF-8''" + filename;

			return ResponseEntity.ok()
					.header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition)
					.body(imageBytesList);
		} catch (JRException e) {
			throw new RuntimeException(e);
		} catch (CommonException e2) {
			throw e2;
		}
	}

	@Transactional
	public ResponseEntity<byte[]> downloadSaleDeliverPrint(User user, Long saleId) {
		try {
			JasperPrint jasperPrint = getSaleDeliverJasperPrint(user, saleId, false);

			ByteArrayOutputStream baos = new ByteArrayOutputStream();

			JRPdfExporter exporter = new JRPdfExporter();
			exporter.setExporterInput(new SimpleExporterInput(jasperPrint));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(baos));

			exporter.exportReport();

			byte[] pdfBytes = baos.toByteArray();

			pdfPrintJourneyHook.afterSaleDeliverPdfPrinted(saleId);

			String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
			String filename = URLEncoder.encode("인도완료증_" + currentDate + ".pdf", StandardCharsets.UTF_8)
					.replaceAll("\\+", "%20");

			String contentDisposition = "inline; filename*=UTF-8''" + filename;

			return ResponseEntity.ok()
					.header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition)
					.contentType(MediaType.APPLICATION_PDF) // ✅ PDF Content-Type
					.body(pdfBytes);
		} catch (JRException e) {
			throw new RuntimeException(e);
		} catch (CommonException e2) {
			throw e2;
		}
	}

	@Transactional
	public JasperPrint getSaleDeliverJasperPrint(User paramUser, Long saleId,
			boolean isPreview) {
		try (InputStream jasperStream = new ClassPathResource(
				"reports/sale_deliver.jrxml").getInputStream()) {
			JasperReport jasperReport = JasperCompileManager.compileReport(jasperStream);

			GetSaleDetailRes data = getSaleDetail(saleId);
			SaleDetailData basicData = data.getBasicData();
			List<SaleDetailItemData> itemDataList =
					itemDataListWithProductFullname(data.getItemDataList());
			SaleDetailPayData payData = data.getPayData();
			List<PaymentItemData> payItemDataList = payData.getPayItemDataList();

			if (basicData == null) {
				throw new CommonException(ExceptionCode.SALE_FAILED_PRINT_DELIVER);
			}

			if (!isPreview && !basicData.isDelivered()) {
				throw new CommonException(ExceptionCode.SALE_FAILED_PRINT_DELIVER_BY_CHANGE_DELIVER_STATUS);
			}

			SaleFileData deliverData = saleMapper.getSaleDeliverBySaleId(saleId);
			Resource signature = null;
			if (deliverData != null) {
				signature = commonFileService.getResource("sale", deliverData.getFileKey());
			}

			// 가맹점 정보
			Franchise franchise = franchiseService.getFranchiseDetail(basicData.getFranchiseId());

			// 출고담당자 정보 및 서명 파일
			User outgoingManagerUser = userMapper.findById(paramUser.getUserId());
			Resource outgoingManagerSignature = null;

			if (outgoingManagerUser != null) {
				UserFile outgoingManagerSignFile =
						userService.downloadUserSignFile(Long.valueOf(outgoingManagerUser.getUserId()));
				if (outgoingManagerSignFile != null) {
					outgoingManagerSignature = commonFileService.getResource("user",
							outgoingManagerSignFile.getFileKey());
				}
			}

			// 총괄담당자 정보 및 서명 파일 (직영점 hh면 ceo_stamp, 아니면 대표 계정 서명)
			ChargeRes managerUser = customerService.getFranchiseOwner(basicData.getFranchiseId());
			Resource managerSignature = null;
			if (franchise.getFranchiseCode() != null && "hh".equalsIgnoreCase(
					franchise.getFranchiseCode())) {
				managerSignature = new ClassPathResource("reports/ceo_stamp.png");
			} else if (managerUser != null) {
				UserFile managerSignFile =
						userService.downloadUserSignFile((long) managerUser.getUserId());
				if (managerSignFile != null) {
					managerSignature = commonFileService.getResource("user", managerSignFile.getFileKey());
				}
			}

			Map<String, Object> parameters = new HashMap<>();

			// 현금 지불 금액
			Long cashPayAmount = payItemDataList.stream()
					.filter(item -> item.getPaymentType() != null && item.getPaymentType() == 2
							&& !item.isPayStatus())
					.map(PaymentItemData::getPayAmount)
					.filter(Objects::nonNull)
					.mapToLong(Long::longValue)
					.sum();

			// 카드 지불 금액
			Long cardPayAmount = payItemDataList.stream()
					.filter(item -> item.getPaymentType() != null && item.getPaymentType() == 1
							&& !item.isPayStatus())
					.map(PaymentItemData::getPayAmount)
					.filter(Objects::nonNull)
					.mapToLong(Long::longValue)
					.sum();

			// 총 지불 금액(결제 합계액)
			Long totalAmount = cashPayAmount + cardPayAmount;

			// 비과세액
			AtomicReference<Long> noTaxAmount = new AtomicReference<>(0L);

			// 과세액
			AtomicReference<Long> taxAmount = new AtomicReference<>(0L);

			// 결제 취소 건은 공급가액·VAT 합산에서 제외
			payItemDataList.stream().filter(x -> !x.isPayStatus()).forEach(x -> {
				if (x.getPaidAmountNoTax() != null) {
					noTaxAmount.updateAndGet(v -> v + x.getPaidAmountNoTax());
				}
				if (x.getPaidAmountTax() != null) {
					taxAmount.updateAndGet(v -> v + x.getPaidAmountTax());
				}
			});

			// 공급가액
			Long supplyAmount = noTaxAmount.get() + Math.round(taxAmount.get() / 1.1);

			// VAT
			Long vatAmount = taxAmount.get() - Math.round(taxAmount.get() / 1.1);

			// 로고 이미지
			BufferedImage logoImage = ImageIO.read(
					Objects.requireNonNull(getClass().getResourceAsStream("/reports/logo/logo.png"))
			);
			parameters.put("logoImage", logoImage);

			// 출고담당자명 및 출고담당자 서명 이미지
			parameters.put("outgoingManagerName",
					Objects.nonNull(outgoingManagerUser) ? outgoingManagerUser.getName() : "");
			BufferedImage outgoingManagerSignatureImage = null;
			if (!isPreview) {
				try (InputStream is = outgoingManagerSignature.getInputStream()) {
					outgoingManagerSignatureImage = ImageIO.read(is);
				} catch (Exception e) {
				}
			}
			parameters.put("outgoingManagerSignature", outgoingManagerSignatureImage);

			// 총괄담당자명 및 총괄담당자 서명 이미지
			parameters.put("managerName",
					Objects.nonNull(managerUser) ? managerUser.getName() : "");
			BufferedImage managerSignatureImage = null;
			if (!isPreview) {
				try (InputStream is = managerSignature.getInputStream()) {
					managerSignatureImage = ImageIO.read(is);
				} catch (Exception e) {
				}
			}
			parameters.put("managerSignature", managerSignatureImage);

			// 구매자 서명 이미지
			BufferedImage signatureImage = null;
			if (!isPreview) {
				try (InputStream is = signature.getInputStream()) {
					signatureImage = ImageIO.read(is);
				} catch (Exception e) {
				}
			}
			parameters.put("signature", signatureImage);

			parameters.put("totalAmount", totalAmount);
			parameters.put("supplyAmount", supplyAmount);
			parameters.put("vatAmount", vatAmount);
			// 계약/인도 문서 금액은 결제된 금액만 표시 (미수 포함 판매가 총액 제외)
			Long paidAmountLong =
					payData.getPaidAmount() != null && payData.getPaidAmount().matches("\\d+")
							? Long.parseLong(payData.getPaidAmount())
							: 0L;
			parameters.put("paidAmount", paidAmountLong);
			parameters.put("saleAmount", paidAmountLong);
			parameters.put("cashPayAmount", cashPayAmount);
			parameters.put("cardPayAmount", cardPayAmount);
			parameters.put("itemDataList", new JRBeanCollectionDataSource(itemDataList));
			parameters.put("customerName", basicData.getCustomerName());
			parameters.put("franchisePhone", franchise.getPhone());
			parameters.put("franchiseAddress",
					franchise.getAddress1() + (
							(franchise.getAddress2() != null && !franchise.getAddress2().isEmpty())
									? " " + franchise.getAddress2()
									: ""));
			parameters.put("registrationNumber", franchise.getRegistrationNumber());
			parameters.put("franchiseName", franchise.getDocumentCenterName());

			DateTimeFormatter formatter = DateTimeFormatter.ofPattern("발행일 yyyy년 MM월 dd일");
			parameters.put("deliveredDate",
					basicData.getDeliveredDate() != null
							? basicData.getDeliveredDate().format(formatter)
							: null);

			return JasperFillManager.fillReport(jasperReport, parameters,
					new JREmptyDataSource());
		} catch (CommonException e) {
			throw e;
		} catch (Exception e2) {
			throw new RuntimeException(e2);
		}
	}

	// 인도완료증 자스퍼 출력 시 상품명에 출력, 배터리 등 합친 텍스트 구성
	private List<SaleDetailItemData> itemDataListWithProductFullname(List<SaleDetailItemData> items) {
		List<SaleDetailItemData> list = new ArrayList<>();

		for (int idx = 0; idx < items.size(); idx++) {
			SaleDetailItemData item = items.get(idx);
			StringBuilder text = new StringBuilder();

			// 구분자 추가
			if (idx != 0) {
				text.append(" / ");
			}

			// 방향 텍스트
			if (item.getSide() != null && !item.getSide().isEmpty()) {
				text.append(item.getSide());
			}

			// 보청기명 텍스트
			if (item.getProductDetailData() != null &&
					item.getProductDetailData().getProductName() != null &&
					!item.getProductDetailData().getProductName().isEmpty()) {
				text.append(": ").append(item.getProductDetailData().getProductName());
			}

			// 출력명 텍스트
			if (item.getProductDetailData() != null &&
					item.getProductDetailData().getHearingAidOutputName() != null &&
					!item.getProductDetailData().getHearingAidOutputName().isEmpty()) {
				text.append("(").append(item.getProductDetailData().getHearingAidOutputName()).append(")");
			}

			// 배터리 텍스트
			if (item.getProductDetailData() != null &&
					item.getProductDetailData().getBattery() != null &&
					!item.getProductDetailData().getBattery().isEmpty()) {
				text.append("-").append(item.getProductDetailData().getBattery());
			}

			item.setFullname(text.toString());

			list.add(item);
		}

		return list;
	}

	/** 구매계약서용 — 품목 payAmount 를 결제 누적액 기준으로 안분(합=결제액). */
	private List<SaleDetailItemData> itemDataListWithPaidAmounts(
			List<SaleDetailItemData> items, long paidTotal) {
		if (items == null || items.isEmpty()) {
			return items;
		}

		long saleTotal = 0L;
		long[] itemSales = new long[items.size()];
		for (int i = 0; i < items.size(); i++) {
			itemSales[i] = parseAmountString(items.get(i).getPayAmount());
			saleTotal += itemSales[i];
		}

		if (paidTotal <= 0L) {
			for (SaleDetailItemData item : items) {
				item.setPayAmount("0");
			}
			return items;
		}

		if (saleTotal <= 0L || paidTotal >= saleTotal) {
			// 전액 결제(또는 판매가 0)면 기존 판매가 유지 / 판매가 없으면 결제액을 첫 행에
			if (saleTotal <= 0L) {
				for (int i = 0; i < items.size(); i++) {
					items.get(i).setPayAmount(i == 0 ? String.valueOf(paidTotal) : "0");
				}
			}
			return items;
		}

		long allocated = 0L;
		for (int i = 0; i < items.size(); i++) {
			long itemPaid;
			if (i == items.size() - 1) {
				itemPaid = Math.max(0L, paidTotal - allocated);
			} else {
				itemPaid = Math.round((double) itemSales[i] * paidTotal / saleTotal);
				allocated += itemPaid;
			}
			items.get(i).setPayAmount(String.valueOf(itemPaid));
		}
		return items;
	}

	private long parseAmountString(String amount) {
		if (amount == null || amount.isBlank() || !amount.matches("\\d+")) {
			return 0L;
		}
		return Long.parseLong(amount);
	}

	@Transactional
	public ResponseEntity<List<byte[]>> previewSaleContractPrint(User paramUser, Long saleId) {
		try {
			JasperPrint jasperPrint = getSaleContractJasperPrint(paramUser, saleId, true);

			List<byte[]> imageBytesList = new ArrayList<>();

			for (int pageIndex = 0; pageIndex < jasperPrint.getPages().size(); pageIndex++) {
				int width = jasperPrint.getPageWidth() * 2;
				int height = jasperPrint.getPageHeight() * 2;

				BufferedImage image = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
				Graphics2D g2 = image.createGraphics();
				g2.setColor(Color.WHITE);
				g2.fillRect(0, 0, width, height);

				JRGraphics2DExporter exporter = new JRGraphics2DExporter();

				SimpleGraphics2DReportConfiguration config = new SimpleGraphics2DReportConfiguration();
				config.setPageIndex(pageIndex);
				config.setZoomRatio(2F);

				exporter.setConfiguration(config);
				exporter.setExporterInput(new SimpleExporterInput(jasperPrint));

				SimpleGraphics2DExporterOutput sg2deo = new SimpleGraphics2DExporterOutput();
				sg2deo.setGraphics2D(g2);
				exporter.setExporterOutput(sg2deo);
				exporter.exportReport();

				try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
					ImageIO.write(image, "png", baos);
					imageBytesList.add(baos.toByteArray());
				} catch (IOException e) {
					throw new RuntimeException(e);
				}
			}

			String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
			String filename = URLEncoder.encode("판매계약서_" + currentDate + ".pdf", StandardCharsets.UTF_8)
					.replaceAll("\\+", "%20");

			String contentDisposition = "inline; filename*=UTF-8''" + filename;

			return ResponseEntity.ok()
					.header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition)
					.body(imageBytesList);
		} catch (JRException e) {
			throw new RuntimeException(e);
		} catch (CommonException e2) {
			throw e2;
		}
	}

	@Transactional
	public ResponseEntity<byte[]> downloadSaleContractPrint(User paramUser, Long saleId) {
		try {
			JasperPrint jasperPrint = getSaleContractJasperPrint(paramUser, saleId, false);

			ByteArrayOutputStream baos = new ByteArrayOutputStream();

			JRPdfExporter exporter = new JRPdfExporter();
			exporter.setExporterInput(new SimpleExporterInput(jasperPrint));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(baos));

			exporter.exportReport();

			byte[] pdfBytes = baos.toByteArray();

			pdfPrintJourneyHook.afterSaleContractPdfPrinted(saleId);

			String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
			String filename = URLEncoder.encode("판매계약서_" + currentDate + ".pdf", StandardCharsets.UTF_8)
					.replaceAll("\\+", "%20");

			String contentDisposition = "inline; filename*=UTF-8''" + filename;

			return ResponseEntity.ok()
					.header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition)
					.contentType(MediaType.APPLICATION_PDF) // ✅ PDF Content-Type
					.body(pdfBytes);
		} catch (JRException e) {
			throw new RuntimeException(e);
		} catch (CommonException e2) {
			throw e2;
		}
	}

	@Transactional
	public JasperPrint getSaleContractJasperPrint(User paramUser, Long saleId, boolean isPreview) {
		try {
			GetSaleDetailRes data = getSaleDetail(saleId);
			SaleDetailData basicData = data.getBasicData();
			SaleDetailPayData payData = data.getPayData();
			long paidAmountLong =
					payData != null && payData.getPaidAmount() != null
							&& payData.getPaidAmount().matches("\\d+")
							? Long.parseLong(payData.getPaidAmount())
							: 0L;
			// 구매계약서 품목 금액 = 결제된 금액만 (판매가 총액 비율로 안분)
			List<SaleDetailItemData> itemDataList = itemDataListWithPaidAmounts(
					itemDataListWithProductFullname(data.getItemDataList()), paidAmountLong);

			if (basicData == null) {
				throw new CommonException(ExceptionCode.SALE_FAILED_PRINT_DELIVER);
			}

			if (!isPreview && !basicData.isDelivered()) {
				throw new CommonException(ExceptionCode.SALE_FAILED_PRINT_DELIVER_BY_CHANGE_DELIVER_STATUS);
			}

			SaleFileData deliverData = saleMapper.getSaleDeliverBySaleId(saleId);

			Resource signature = null;
			if (deliverData != null) {
				signature = commonFileService.getResource("sale", deliverData.getFileKey());
			}

			// 가맹점 정보
			Franchise franchise = franchiseService.getFranchiseDetail(basicData.getFranchiseId());

			// 고객 정보
			CustomerRes customer = customerService.getCustomerDetail(basicData.getCustomerId());

			String reportPath = resolveHearingAidContractReportPath(franchise.getFranchiseCode());
			try (InputStream jasperStream = new ClassPathResource(reportPath).getInputStream()) {
			JasperReport jasperReport = JasperCompileManager.compileReport(jasperStream);

			// 판매자 정보 및 서명 파일 (직영점 hh면 ceo_stamp, 아니면 대표 계정 서명)
			ChargeRes franchiseOwner = customerService.getFranchiseOwner(basicData.getFranchiseId());
			Resource franchiseOwnerSignature = null;
			if (franchise.getFranchiseCode() != null && "hh".equalsIgnoreCase(
					franchise.getFranchiseCode())) {
				franchiseOwnerSignature = new ClassPathResource("reports/ceo_stamp.png");
			} else if (franchiseOwner != null) {
				UserFile franchiseOwnerSignFile =
						userService.downloadUserSignFile((long) franchiseOwner.getUserId());
				if (franchiseOwnerSignFile != null) {
					franchiseOwnerSignature = commonFileService.getResource("user",
							franchiseOwnerSignFile.getFileKey());
				}
			}

			Map<String, Object> parameters = new HashMap<>();

			// 로고 이미지
			BufferedImage logoImage = ImageIO.read(
					Objects.requireNonNull(getClass().getResourceAsStream("/reports/logo/logo.png"))
			);
			parameters.put("logoImage", logoImage);

			// 고객 서명 이미지
			BufferedImage signatureImage = null;
			if (!isPreview) {
				try (InputStream is = signature.getInputStream()) {
					signatureImage = ImageIO.read(is);
				} catch (Exception e) {
				}
			}
			parameters.put("customerSignature", signatureImage);

			// 판매자 서명 이미지
			BufferedImage franchiseOwnerSignatureImage = null;
			if (!isPreview) {
				try (InputStream is = franchiseOwnerSignature.getInputStream()) {
					franchiseOwnerSignatureImage = ImageIO.read(is);
				} catch (Exception e) {
				}
			}
			parameters.put("franchiseSignature", franchiseOwnerSignatureImage);

			DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
			parameters.put("deliveredDate",
					basicData.getDeliveredDate() != null
							? basicData.getDeliveredDate().format(formatter)
							: null);

			parameters.put("customerName", customer.getCustomerInfo().getName());

			if (customer.getCustomerInfo().getBirth() == null) {
				parameters.put("customerBirth", "");
			} else {
				parameters.put("customerBirth", customer.getCustomerInfo().getBirth().toString());
			}

			if (customer.getCustomerAddressList() == null || customer.getCustomerAddressList()
					.isEmpty()) {
				parameters.put("customerAddress", "");
			} else {
				CustomerAddress customerAddress = customer.getCustomerAddressList().stream()
						.filter(x -> Boolean.TRUE.equals(x.getDefaultFlag()))
						.findFirst()
						.orElse(customer.getCustomerAddressList().get(0));
				parameters.put("customerAddress", customerAddress.getAddress());
			}

			parameters.put("franchiseName", franchise.getDocumentCenterName());
			parameters.put("franchiseRegNo", franchise.getRegistrationNumber());
			parameters.put("franchiseOwner", Objects.nonNull(franchiseOwner) ?
					franchiseOwner.getName() : "");
			parameters.put("franchiseAddress",
					franchise.getAddress1() + (
							(franchise.getAddress2() != null && !franchise.getAddress2().isEmpty())
									? " " + franchise.getAddress2()
									: ""));

			String str = franchise.getFranchiseTel();
			List<String> franchiseNumberList = Objects.isNull(str) ? new ArrayList<>() :
					Arrays.asList(str.split("\\|"));
			String franchiseNumber =
					franchiseNumberList.isEmpty() ? "" :
							franchiseNumberList.get(franchiseNumberList.size() - 1);
			parameters.put("franchiseTel", formatPhoneNumber(franchiseNumber));

			parameters.put("itemList", new JRBeanCollectionDataSource(itemDataList));

			if (isDirectOwnedCenter(franchise.getFranchiseCode())) {
				User loginUser = userMapper.findById(paramUser.getUserId());
				parameters.put("managerName",
						Objects.nonNull(loginUser) ? loginUser.getName() : "");
				parameters.put("managerTel",
						Objects.nonNull(loginUser) && loginUser.getMobilePhone() != null
								? formatPhoneNumber(loginUser.getMobilePhone()) : "");
			}

			return JasperFillManager.fillReport(jasperReport, parameters,
					new JREmptyDataSource());
			}
		} catch (CommonException e) {
			throw e;
		} catch (Exception e2) {
			throw new RuntimeException(e2);
		}
	}

	public SaleDetailItemData getSaleDetailItemData(Long saleDetailId) {
		return saleMapper.getSaleDetailItemData(saleDetailId);
	}

	private void cancelSaleSms(Long saleId) {
		List<String> msgIdList = smsUtil.getSmsReserveMessageMsgId("C", saleId);

		Long franchiseId = saleMapper.getFranchiseIdBySaleId(saleId);

		if (msgIdList != null && !msgIdList.isEmpty()) {
			msgIdList.forEach(msgId -> smsUtil.cancelSmsReserveMessage(msgId, franchiseId));
		}
	}

	private void cancelSaleWarrantySms(Long saleId) {
		List<String> msgIdList = smsUtil.getSmsReserveMessageMsgId("W", saleId);

		Long franchiseId = saleMapper.getFranchiseIdBySaleId(saleId);

		if (msgIdList != null && !msgIdList.isEmpty()) {
			msgIdList.forEach(msgId -> smsUtil.cancelSmsReserveMessage(msgId, franchiseId));
		}
	}

	@Transactional(readOnly = true)
	public byte[] excelDownload(GetSaleListReq req) throws java.io.IOException {
		// 전체 데이터 조회를 위한 새 요청 객체 생성
		GetSaleListReq excelReq = GetSaleListReq.builder()
				.franchiseId(req.getFranchiseId())
				.startDate(req.getStartDate())
				.endDate(req.getEndDate())
				.keyword(req.getKeyword())
				.excel(true)
				.build();

		List<SaleListItemData> datas = saleMapper.getSaleList(excelReq);

		// ExcelBuilder 사용하여 엑셀 생성
		com.hanahearing.common.utils.ExcelUtils.ExcelBuilder builder =
				com.hanahearing.common.utils.ExcelUtils.createExcelBuilder("판매목록");

		// 헤더 정의
		String[] headers = {
				"순번", "판매번호", "상품명", "가맹점명", "고객명", "수량", "상태", "판매가(원)", "판매일"
		};
		builder.createHeaders(headers);

		// 데이터 행 추가
		int rowNum = 1;
		for (SaleListItemData data : datas) {
			Object[] rowData = {
					rowNum++,                           // 순번
					data.getSaleNumber(),               // 판매번호
					data.getProductName(),              // 상품명
					data.getFranchiseName(),            // 가맹점명
					data.getCustomerName(),             // 고객명
					data.getCount(),                    // 수량
					convertSaleStatus(data.getSaleStatus(), data.isDelivered()), // 상태
					data.getPrice(),                    // 판매가(원)
					data.getSaleDate()                  // 판매일
			};
			builder.addDataRow(rowData);
		}

		// 열 너비 자동 조정 후 빌드
		return builder.autoSizeColumns().build();
	}

	/**
	 * 선결제상품 목록 조회
	 */
	@Transactional(readOnly = true)
	public GetPresaleListRes getPresaleList(User user, Integer franchiseId,
			String customerName, String productName, List<Long> excludeSaleDetailIds, Integer page,
			Integer size) {

		if (!UserFranchiseAccess.canAccessFranchise(user, franchiseId)) {
			throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
		}

		// 가맹점 정보 조회 (가격 계산용)
		Franchise franchise = franchiseMapper.getFranchiseDetail(franchiseId);
		if (franchise == null) {
			throw new CommonException(ExceptionCode.NO_FRANCHISE_DATA);
		}

		Integer offset = (page - 1) * size;

		List<PresaleItemData> presaleList = saleMapper.getPresaleList(
				franchiseId, customerName, productName, excludeSaleDetailIds, size, offset
		);

		// ✅ 가격 로직 적용 (FranchisePriceStrategy 사용)
		presaleList.forEach(presaleItem -> {
			// 1. ProductDetailView 생성
			ProductDetailView productView = new ProductDetailView();
			productView.setProductId(presaleItem.getProductId().intValue());
			productView.setHqPrice(presaleItem.getHqPrice());
			productView.setFranchisePrice(presaleItem.getFranchisePrice());
			productView.setNewFranchisePrice(presaleItem.getNewFranchisePrice());
			productView.setSpecialPrice1(presaleItem.getSpecialPrice1());
			productView.setSpecialPrice2(presaleItem.getSpecialPrice2());
			productView.setPhPrice(presaleItem.getPhPrice());
			productView.setPromotionPrice(presaleItem.getPromotionPrice());
			productView.setIsPromotion(presaleItem.getIsPromotion());
			productView.setPromotionStartDate(presaleItem.getPromotionStartDate());
			productView.setPromotionEndDate(presaleItem.getPromotionEndDate());

			// 2. FranchisePriceStrategy로 가맹점별 가격 계산
			Long calculatedPrice = FranchisePriceStrategy
					.fromCode(franchise.getFranchiseCode())
					.calculate(franchise, productView);
			long tierPrice = Objects.requireNonNullElse(calculatedPrice, 0L);

			// 구 삼항(!isPromotion)은 Boolean null 시 NPE·적용기간 미반영 → Applicator로 통일
			long finalPrice = PromotionPriceApplicator.resolveProductPrice(
					franchise.getFranchiseCode(),
					presaleItem.getIsPromotion(),
					presaleItem.getPromotionPrice(),
					presaleItem.getPromotionStartDate(),
					presaleItem.getPromotionEndDate(),
					tierPrice,
					LocalDate.now());

			// 4. 계산된 가격 설정
			presaleItem.setProductPrice(finalPrice);

			log.info(
					"선결제 상품 가격 계산 - saleDetailId: {}, franchiseCode: {}, calculatedPrice: {}, finalPrice: {}",
					presaleItem.getSaleDetailId(), franchise.getFranchiseCode(), calculatedPrice, finalPrice);
		});

		Integer totalCount = saleMapper.getPresaleCount(
				franchiseId, customerName, productName, excludeSaleDetailIds
		);

		return GetPresaleListRes.builder()
				.data(presaleList)
				.total(totalCount)
				.page(page)
				.size(size)
				.build();
	}

	public Boolean requestMobilePaymentCheck(RequestMobileSalePaymentCheckReq req) {
		return saleMapper.requestMobilePaymentCheck(req);
	}

	/**
	 * 판매 상태 변환
	 */
	private String convertSaleStatus(String status, boolean isDelivered) {
		if (isDelivered) {
			return "인도완료";
		}

		if (status == null) {
			return "";
		}
		switch (status) {
			case "PENDING":
				return "결제 전";
			case "INPROGRESS":
				return "결제 중";
			case "PAID":
				return "결제 완료";
			case "CANCELED":
				return "판매 취소";
			default:
				return status;
		}
	}

	@Transactional(readOnly = true)
	public List<GetSaleTotalPricePerStatusRes> getSaleTotalPricePerStatus(GetSaleListReq req) {
		return saleMapper.getSaleStatusTotalPrice(req);
	}

	@Transactional
	public void updateSalePaymentPayDate(UpdateSalePaymentPayDateReq req) {
		Integer result = saleMapper.updateSalePaymentPayDate(req);

		if (result != 1) {
			throw new CommonException(ExceptionCode.SALE_FAILED_UPDATE_PAYMENT_PAY_DATE);
		}

		// 수정한 행이 완납을 만든 결제일 때만 기존 보증 문자를 취소하고 수정 일시로 다시 예약한다.
		rescheduleWarrantySmsIfCompletingPaymentChanged(req.getSalesPurchaseHistoryId());
	}

	/**
	 * 품목 판매가 합. 완납 결제 행을 고를 때 이 금액 이상이 되는 결제를 찾는다.
	 */
	private long sumSaleItemPayAmount(List<SaleDetailItemData> items) {
		if (items == null || items.isEmpty()) {
			return 0L;
		}
		return items.stream()
				.mapToLong(item -> SaleFullPaymentResolver.parseWonAmount(
						item != null ? item.getPayAmount() : null))
				.sum();
	}

	/**
	 * 저장 직후 결제 이력을 다시 읽어 완납 결제 일시 문자열을 만든다.
	 * 결제 직후에는 메모리의 이전 목록에 방금 넣은 행이 없으므로 DB를 다시 읽는다.
	 */
	private String resolveFullPaymentAtText(Long saleId, long saleItemTotal) {
		List<PaymentItemData> payments = saleMapper.getSalePayItemBySaleId(saleId);
		return SaleFullPaymentResolver.findCompletingPayment(payments, saleItemTotal)
				.map(SaleFullPaymentResolver::formatEffectivePayAt)
				.orElse(null);
	}

	/**
	 * 보청기이고 보증개월이 3개월 이상인 품목만 보증 만료 문자(W)를 예약한다.
	 * 넘기는 일시는 판매일시가 아니라 완납 결제 일시이다.
	 */
	private void scheduleSaleWarrantySms(
			GetSaleDetailRes saleDetail, String warrantyBaseAt, Boolean isSkipSend) {
		if (saleDetail == null || saleDetail.getBasicData() == null
				|| saleDetail.getItemDataList() == null) {
			return;
		}
		Long saleId = saleDetail.getBasicData().getSaleId();
		if (warrantyBaseAt == null || warrantyBaseAt.isBlank()) {
			log.warn("완납 결제 일시를 찾지 못해 보증 문자를 예약하지 않습니다. saleId={}", saleId);
			return;
		}

		saleDetail.getItemDataList().forEach(item -> {
			if (item.getWarrantyPeriod() != null
					&& item.getWarrantyPeriod() >= 3
					&& item.getProductDetailData() != null
					&& Objects.equals(item.getProductDetailData().getCategoryId(), 1)) {
				log.info(
						"보증 문자 예약. saleId={}, warrantyBaseAt={}, warrantyPeriod={}",
						saleId, warrantyBaseAt, item.getWarrantyPeriod());
				smsScheduledService.sendSmsBySaleWarranty(
						saleDetail.getBasicData().getCustomerId(),
						saleDetail.getBasicData().getFranchiseId().longValue(),
						saleId,
						warrantyBaseAt,
						item.getWarrantyPeriod(),
						isSkipSend,
						Optional.ofNullable(item.getSerialNumber()).orElse("-")
				);
			}
		});
	}

	/**
	 * 결제일시 수정 후, 고친 행이 완납을 만든 행일 때만 보증 문자(W)를 다시 예약한다.
	 */
	private void rescheduleWarrantySmsIfCompletingPaymentChanged(Long salesPurchaseHistoryId) {
		Long saleId = saleMapper.getSaleIdBySalesPurchaseHistoryId(salesPurchaseHistoryId);
		if (saleId == null) {
			log.warn(
					"결제일시만 수정했습니다. 판매 결제 행이 아니라 보증 문자는 바꾸지 않습니다. historyId={}",
					salesPurchaseHistoryId);
			return;
		}

		GetSaleDetailRes saleDetail = getSaleDetail(saleId);
		List<PaymentItemData> payments = saleDetail.getPayData() != null
				? saleDetail.getPayData().getPayItemDataList()
				: List.of();
		Optional<PaymentItemData> completingPayment = SaleFullPaymentResolver.findCompletingPayment(
				payments, sumSaleItemPayAmount(saleDetail.getItemDataList()));

		if (completingPayment.isEmpty()
				|| !Objects.equals(
				completingPayment.get().getSalesPurchaseHistoryId(), salesPurchaseHistoryId)) {
			log.info(
					"수정한 결제는 완납을 만든 행이 아니라 보증 문자를 유지합니다. saleId={}, historyId={}",
					saleId, salesPurchaseHistoryId);
			return;
		}

		Long franchiseId = saleMapper.getFranchiseIdBySaleId(saleId);
		FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);
		if (franchiseAligoInfo == null) {
			log.info("가맹점 문자 설정이 없어 보증 문자 재예약을 건너뜁니다. saleId={}", saleId);
			return;
		}

		String warrantyBaseAt = SaleFullPaymentResolver.formatEffectivePayAt(completingPayment.get());
		log.info(
				"완납 결제 일시를 수정해 보증 문자를 다시 예약합니다. saleId={}, historyId={}, warrantyBaseAt={}",
				saleId, salesPurchaseHistoryId, warrantyBaseAt);
		cancelSaleWarrantySms(saleId);
		scheduleSaleWarrantySms(saleDetail, warrantyBaseAt, false);
	}
}
