package com.hanahearing.repair.service;

import static com.hanahearing.filemanagement.manager.CommonFileManager.deleteFile;
import static com.hanahearing.filemanagement.manager.CommonFileManager.getFileExtension;
import static com.hanahearing.filemanagement.manager.CommonFileManager.getFileUrl;
import static com.hanahearing.filemanagement.manager.CommonFileManager.saveFile;
import static com.hanahearing.repair.service.RepairUtil.repairMappingSymptomsAndRework;
import static com.hanahearing.van.util.RequestPaymentUtil.cancelPaymentStatusCodeChecker;
import static com.hanahearing.van.util.RequestPaymentUtil.requestPaymentStatusCodeChecker;

import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.customer.dto.ChargeRes;
import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.domain.CustomerHearingAid;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.HqInvoice;
import com.hanahearing.domain.User;
import com.hanahearing.domain.UserFile;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.filemanagement.Service.CommonFileService;
import com.hanahearing.franchise.service.FranchiseService;
import com.hanahearing.hqinvoice.dto.ChargeProductInfoRes;
import com.hanahearing.hqinvoice.dto.HqInvoiceReq;
import com.hanahearing.hqinvoice.mapper.HqInvoiceMapper;
import com.hanahearing.hqinvoice.service.HqInvoiceService;
import com.hanahearing.product.dto.response.ProductDetailResponse;
import com.hanahearing.product.mapper.ProductMapper;
import com.hanahearing.repair.dto.model.RepairCardData;
import com.hanahearing.repair.dto.model.RepairFileData;
import com.hanahearing.repair.dto.model.RepairListItemData;
import com.hanahearing.repair.dto.request.CancelRepairPaymentReq;
import com.hanahearing.repair.dto.request.GetRepairListReq;
import com.hanahearing.repair.dto.request.InsertRepairReq;
import com.hanahearing.repair.dto.request.RefundRepairReq;
import com.hanahearing.repair.dto.request.RequestRepairPaymentReq;
import com.hanahearing.repair.dto.request.UpdateRepairReq;
import com.hanahearing.repair.dto.response.GetRepairDetailRes;
import com.hanahearing.repair.dto.response.GetRepairListRes;
import com.hanahearing.repair.mapper.RepairMapper;
import com.hanahearing.sale.dto.model.SaleDetailItemData;
import com.hanahearing.sale.service.SaleService;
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
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.sql.Timestamp;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;
import javax.imageio.ImageIO;
import lombok.RequiredArgsConstructor;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperCompileManager;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.JasperReport;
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

@Service
@RequiredArgsConstructor
public class RepairService {

	private final RepairMapper repairMapper;
	private final ProductMapper productMapper;
	private final HqInvoiceMapper hqInvoiceMapper;
	private final HqInvoiceService hqInvoiceService;
	private final UserMapper userMapper;
	private final CustomerService customerService;
	private final UserService userService;
	private final RequestPaymentService requestPaymentService;
	private final CommonFileService commonFileService;
	private final FranchiseService franchiseService;
	private final SaleService saleService;

	public List<RepairCardData> getRepairForCustomerMiddleCard(GetCustomerMiddleCardReq req) {
		List<RepairCardData> repairCardDataList =
				repairMapper.getRepairForCustomerMiddleCard(req);

		repairCardDataList.forEach(repairCardData -> {
			// 보유 보청기 정보 불러오기
			CustomerHearingAid aid =
					customerService.getCustomerHearingAid(repairCardData.getHearingAidInfoId());

			if (aid == null) {
				return;
			}

			ProductDetailResponse productDetail = ProductDetailResponse.builder()
					.productDetailData(productMapper.findProductInfoByProductId(aid.getProductId()))
					.build();

			aid.setProductDetailData(productDetail);

			repairCardData.setHearingAidInfo(aid);

			// 증상 및 재제작 Index에 따라 증상, 재제작명 매핑
			repairMappingSymptomsAndRework(repairCardData);

			// 결제 정보 세팅
			repairCardData.setPaymentItemInfo(repairMapper.getRepairPaymentItemByRepairId(
					repairCardData.getRepairId()));
		});

		return repairCardDataList;
	}

	/** 수리 목록 sortBy → SQL (화이트리스트) */
	private static final Map<String, String> REPAIR_LIST_SORT = Map.ofEntries(
			Map.entry("repairDate", "r.repair_date"),
			Map.entry("repairId", "r.repair_id"),
			Map.entry("productName", ListSortUtils.text("p.product_name")),
			Map.entry("customerName", ListSortUtils.text(
					"COALESCE(NULLIF(TRIM(c.alias), ''), c.name)")),
			Map.entry("count", "count(*)"),
			Map.entry("repairPrice", "r.repair_price"),
			Map.entry("franchiseName", ListSortUtils.text("f.center_name")),
			Map.entry("repairType", "r.repair_type"),
			// 상태: CANCELED(0) < DELIVERED(1) < PAID(2) < PENDING(3) 순서로 정렬
			Map.entry("repairStatus",
					"CASE WHEN r.canceled_date IS NOT NULL THEN 0"
					+ " WHEN r.is_delivered THEN 1"
					+ " WHEN r.repair_price IS NOT NULL THEN 2"
					+ " ELSE 3 END"));

	private void applyRepairListOrderBy(GetRepairListReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				REPAIR_LIST_SORT,
				"r.repair_date DESC, r.repair_id DESC"));
	}

	public GetRepairListRes getRepairList(GetRepairListReq req) {
		applyRepairListOrderBy(req);
		List<RepairListItemData> itemList = repairMapper.getRepairList(req);
		Long total = repairMapper.getRepairListCount(req);

		return GetRepairListRes.builder()
				.itemList(itemList)
				.total(total)
				.build();
	}

	public GetRepairDetailRes getRepairDetail(Long repairId) {
		GetRepairDetailRes repairDetail = repairMapper.getRepairDetail(repairId);

		if (repairDetail == null) {
			throw new CommonException(ExceptionCode.REPAIR_FAILED_SEARCH_DETAIL);
		}

		// 보유 보청기 정보 불러오기
		CustomerHearingAid aid =
				customerService.getCustomerHearingAid(repairDetail.getHearingAidInfoId());

		if (aid == null) {
			throw new CommonException(ExceptionCode.REPAIR_CUSTOMER_HEARING_AID_NOT_FOUND);
		}

		ProductDetailResponse productDetail = ProductDetailResponse.builder()
				.productDetailData(productMapper.findProductInfoByProductId(aid.getProductId()))
				.build();

		aid.setProductDetailData(productDetail);

		repairDetail.setHearingAidInfo(aid);

		// 증상 및 재제작 Index에 따라 증상, 재제작명 매핑
		repairMappingSymptomsAndRework(repairDetail);

		// 결제 정보 세팅
		repairDetail.setPaymentItemInfo(repairMapper.getRepairPaymentItemByRepairId(repairId));

		return repairDetail;
	}

	@Transactional
	public Long insertRepair(User user, InsertRepairReq req) {
		req.setManagerId(Long.valueOf(user.getUserId()));

		Long result = repairMapper.insertRepair(req);

		if (result != 1) {
			throw new CommonException(ExceptionCode.REPAIR_FAILED_INSERT);
		}

		// 무상 수리: 등록과 동시에 무상 결제 처리(0원 현금)
		if ("FREE".equals(req.getPaymentType())) {
			GetRepairDetailRes repairDetail = getRepairDetail(req.getRepairId());
			RequestRepairPaymentReq freePaymentReq = RequestRepairPaymentReq.builder()
					.repairId(req.getRepairId())
					.paidAmount(0D)
					.paidAmountNoTax(0D)
					.paidAmountTax(0D)
					.paymentType(2)
					.installmentMonth("00")
					.requestPaymentReceiveData(null)
					.registeredBy(user.getUserId())
					.build();
			processRepairPayment(freePaymentReq, repairDetail);
		}

		return req.getRepairId();
	}

	@Transactional
	public Long updateRepair(UpdateRepairReq req) {
		Long result = repairMapper.updateRepair(req);

		if (result != 1) {
			throw new CommonException(ExceptionCode.REPAIR_FAILED_UPDATE);
		}

		return req.getRepairId();
	}

	@Transactional
	public String requestRepairPayment(RequestRepairPaymentReq req) {
		// 단말기 응답 데이터
		RequestPaymentReceiveData requestPaymentReceiveData =
				req.getRequestPaymentReceiveData();

		// 단말기 응답 에러 처리
		if (req.getPaymentType().equals(1)) {
			// 결제 요청 결과 예외 처리
			requestPaymentStatusCodeChecker(requestPaymentReceiveData);
		}

		GetRepairDetailRes repairDetail = getRepairDetail(req.getRepairId());
		processRepairPayment(req, repairDetail);
		return "결제되었습니다.";
	}

	/**
	 * 수리 결제 처리 공통 로직: 판매 히스토리 삽입 → 수리 결제 정보 갱신 → HQ 청구서 발급
	 */
	private void processRepairPayment(RequestRepairPaymentReq req, GetRepairDetailRes repairDetail) {
		RequestPaymentReceiveData requestPaymentReceiveData = req.getRequestPaymentReceiveData();

		Long franchiseId = repairDetail.getFranchiseId();
		Integer type = 3;
		String details = "수리";

		String name =
				(repairDetail.getCustomerAlias() == null || repairDetail.getCustomerAlias().isBlank())
						? repairDetail.getCustomerName() : repairDetail.getCustomerAlias();
		String content = name
				+ " "
				+ repairDetail.getHearingAidInfo().getProductDetailData().getProductDetailData()
				.getProductName()
				+ " 수리";
		String refTableName = "repair";
		Long refTablePk = req.getRepairId();
		Double totalAmount = req.getPaidAmount();
		Timestamp occurredAt = Timestamp.valueOf(LocalDateTime.now());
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
				.build();

		// 판매 히스토리 삽입
		Long result = requestPaymentService.insertSalesPurchaseHistory(insertSalesPurchaseHistoryData);

		// 히스토리 삽입 후 결제 완료 처리 (무상 수리 포함: null이면 0으로 저장)
		if (result == 1) {
			Double repairPrice = req.getPaidAmount() != null ? req.getPaidAmount() : 0D;
			Long result2 = repairMapper.updateRepairPaymentInfo(req.getRepairId(), repairPrice,
					insertSalesPurchaseHistoryData.getSalesPurchaseHistoryId());

			if (result2 != 1) {
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
			}

			// 청구서 및 세금계산서 발급(후입금)
			ChargeProductInfoRes productInfo =
					hqInvoiceMapper.getChargeProductInfoByHearingAidId(repairDetail.getHearingAidInfoId());

			String originalRemark = repairDetail.getRemark();
			String plainRemark = originalRemark != null ? originalRemark
																										.replaceAll("(?i)<br\\s*/?>",
																												"\n")   // <br> → 개행
																										.replaceAll("(?i)</p>",
																												"\n")         // </p> → 개행
																										.replaceAll("<[^>]*>",
																												"")            // 나머지 태그 전부 제거
																										.replaceAll("&nbsp;",
																												" ")            // HTML 엔티티 일부 치환
																										.trim() : "";

			HqInvoiceReq hqInvoiceReq = HqInvoiceReq.builder()
					.franchiseId(Math.toIntExact(repairDetail.getFranchiseId()))
					.type("2")
					.content(productInfo.getProductName())
					.brand(productInfo.getPlatformName())
					.amount(0L)
					.quantity(1)
					.invoiceDate(repairDetail.getRepairDate())
					.repairId(repairDetail.getRepairId())
					.userId(registeredBy)
//					수리는 과세
					.taxType(1)
					.remark(plainRemark)
					.directInsertFlag(false)
					.payAvailableFlag(false)
					.build();

			hqInvoiceService.insertHqInvoice(hqInvoiceReq);
		} else {
			throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
		}
	}

	@Transactional
	public String cancelRepairPayment(User user, CancelRepairPaymentReq req) {
		Long repairId = req.getRepairId();
		Long salesPurchaseHistoryId = req.getSalesPurchaseHistoryId();
		String paymentType = req.getPaymentType();
		RequestPaymentReceiveData requestPaymentReceiveData = req.getRequestPaymentReceiveData();

		GetRepairDetailRes repairDetail = getRepairDetail(repairId);
		List<PaymentItemData> paymentItemData = repairDetail.getPaymentItemInfo();

		// 히스토리가 없으면 에러
		if (paymentItemData == null || paymentItemData.isEmpty() ||
				paymentItemData.stream()
						.noneMatch(x -> x.getSalesPurchaseHistoryId().equals(salesPurchaseHistoryId))) {
			throw new CommonException(ExceptionCode.NICE_VAN_FAILED_CANCEL_BY_UNKNOWN_ERROR);
		}
		// 신용카드 건 결제 취소 결과 예외 처리
		else if (paymentType.equals("1")) {
			cancelPaymentStatusCodeChecker(requestPaymentReceiveData);
		}

		// 이후 결제 취소 진행
		processRepairPaymentCancel(user, repairId, salesPurchaseHistoryId, repairDetail,
				req.getIsCancelSkipVan(), user.getUserId());
		return "결제 취소되었습니다.";
	}

	/**
	 * 수리 결제 취소 공통 로직: 판매 히스토리 삭제 → 수리 결제 정보 초기화 → HQ 청구서 취소
	 */
	private void processRepairPaymentCancel(User user, Long repairId, Long salesPurchaseHistoryId,
			GetRepairDetailRes repairDetail, Boolean isCancelSkipVan, Integer userId) {
		Long result = requestPaymentService.deleteSaleHistory(salesPurchaseHistoryId, 33,
				isCancelSkipVan, userId);
		if (result != 1) {
			throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
		}
		Long result2 = repairMapper.updateRepairPaymentInfo(repairId, null, null);
		if (result2 != 1) {
			throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
		}
		// TODO: 후입금 데이터 삭제
		HqInvoice hqInvoice = hqInvoiceMapper.getHqInvoiceInfoByRepairId(repairDetail.getRepairId());
		if (hqInvoice != null) {
			hqInvoice.setUserId(user.getUserId());
			hqInvoiceService.cancelTaxInvoice(hqInvoice);
		}
	}

	@Transactional
	public String refundRepair(User user, RefundRepairReq req) {
		GetRepairDetailRes repairDetail = getRepairDetail(req.getRepairId());
		List<PaymentItemData> paymentItemData = repairDetail.getPaymentItemInfo();

		// 무상 수리: 미취소 결제 건이 있으면 결제 취소 선처리(한 번의 수리 취소로 결제 취소까지 처리)
		if ("FREE".equals(repairDetail.getPaymentType()) && paymentItemData != null) {
			for (PaymentItemData item : paymentItemData) {
				if (item != null && !item.isPayStatus()) {
					processRepairPaymentCancel(user, req.getRepairId(),
							item.getSalesPurchaseHistoryId(), repairDetail, false, user.getUserId());
				}
			}
			// 선처리 후 갱신된 결제 정보로 재조회
			repairDetail = getRepairDetail(req.getRepairId());
			paymentItemData = repairDetail.getPaymentItemInfo();
		}

		// 결제 취소 안되었으면 수리 취소 불가능
		if (paymentItemData != null && paymentItemData.stream()
				.anyMatch(x -> x != null && !x.isPayStatus())) {
			throw new CommonException(ExceptionCode.REPAIR_FAILED_REFUND_BY_NOT_CANCELED_PAYMENT);
		}

		Long result = repairMapper.updateRepairCancelInfo(repairDetail.getRepairId());

		if (result != 1) {
			throw new CommonException(ExceptionCode.REPAIR_FAILED_REFUND);
		}

		// 인도 완료 건에서 취소되면 인도 취소
		if (repairDetail.getRepairPrice() != null && repairDetail.isDelivered()) {
			deliverCancelRepair(req.getRepairId());
		}

		// 수리 접수 건에서 취소되면 접수 취소
		if (repairDetail.getReceiptDate() != null) {
			receiptCancelRepair(req.getRepairId());
		}

		return "취소되었습니다";
	}

	@Transactional
	public String receiptRepair(Long repairId, MultipartFile signature) {
		// 서명 파일 저장
		String key = UUID.randomUUID().toString();
		String url = getFileUrl("repair", repairId);
		saveFile(key, signature, url);

		String ext = "." + getFileExtension(signature.getOriginalFilename());
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy_MM_dd");
		String now = LocalDate.now().format(formatter);
		String orgName = "REPAIR_RECEIPT_SIGN_" + repairId + "_" + now + ext;

		Long result = repairMapper.updateRepairReceiptSignature(repairId, url, key, orgName);

		if (result != 1) {
			throw new CommonException(ExceptionCode.REPAIR_FAILED_UPDATE_RECEIPT_SIGNATURE);
		}

		// 접수 완료 표시
		Long result2 = repairMapper.updateRepairReceipt(repairId, true);

		if (result2 != 1) {
			throw new CommonException(ExceptionCode.REPAIR_FAILED_UPDATE_RECEIPT_SIGNATURE);
		}

		return "접수 완료되었습니다.";
	}

	@Transactional
	public String receiptCancelRepair(Long repairId) {
		// 서명 파일 삭제
		RepairFileData receiptData = repairMapper.getRepairReceiptByRepairId(repairId);

		deleteFile(receiptData.getFileKey(), receiptData.getFileOrgname(), receiptData.getFileUrl());

		Long result = repairMapper.deleteRepairReceipt(repairId);

		if (result != 1) {
			throw new CommonException(ExceptionCode.REPAIR_FAILED_UPDATE_RECEIPT_SIGNATURE_CANCEL);
		}

		// 접수 완료 표시 해제
		Long result2 = repairMapper.updateRepairReceipt(repairId, false);

		if (result2 != 1) {
			throw new CommonException(ExceptionCode.REPAIR_FAILED_UPDATE_RECEIPT_SIGNATURE_CANCEL);
		}

		return "접수 취소되었습니다.";
	}

	@Transactional
	public ResponseEntity<byte[]> printRepairReceipt(User user, Long saleId) {
		try {
			JasperPrint jasperPrint = getRepairDeliverJasperPrint(user, saleId, false,
					"RECEIPT");

			ByteArrayOutputStream baos = new ByteArrayOutputStream();

			JRPdfExporter exporter = new JRPdfExporter();
			exporter.setExporterInput(new SimpleExporterInput(jasperPrint));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(baos));

			exporter.exportReport();

			byte[] pdfBytes = baos.toByteArray();

			String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
			String filename = URLEncoder.encode("수리접수증_" + currentDate + ".pdf", StandardCharsets.UTF_8)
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
	public ResponseEntity<List<byte[]>> previewRepairReceipt(User user, Long saleId) {
		try {
			JasperPrint jasperPrint = getRepairDeliverJasperPrint(user, saleId, true,
					"RECEIPT");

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
			String filename = URLEncoder.encode("수리접수증_" + currentDate + ".pdf", StandardCharsets.UTF_8)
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
	public String deliverRepair(Long repairId, MultipartFile signature) {
		// 서명 파일 저장
		String key = UUID.randomUUID().toString();
		String url = getFileUrl("repair", repairId);
		saveFile(key, signature, url);

		String ext = "." + getFileExtension(signature.getOriginalFilename());
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy_MM_dd");
		String now = LocalDate.now().format(formatter);
		String orgName = "REPAIR_SIGN_" + repairId + "_" + now + ext;

		Long result = repairMapper.updateRepairDeliverSignature(repairId, url, key, orgName);

		if (result != 1) {
			throw new CommonException(ExceptionCode.REPAIR_FAILED_UPDATE_DELIVER_SIGNATURE);
		}

		// 인도 완료 표시
		Long result2 = repairMapper.updateRepairDeliver(repairId, true);

		if (result2 != 1) {
			throw new CommonException(ExceptionCode.REPAIR_FAILED_UPDATE_DELIVER_SIGNATURE);
		}

		return "인도 완료되었습니다.";
	}

	@Transactional
	public String deliverCancelRepair(Long repairId) {
		// 서명 파일 삭제
		RepairFileData deliverData = repairMapper.getRepairDeliverByRepairId(repairId);

		deleteFile(deliverData.getFileKey(), deliverData.getFileOrgname(), deliverData.getFileUrl());

		Long result = repairMapper.deleteRepairDeliver(repairId);

		if (result != 1) {
			throw new CommonException(ExceptionCode.REPAIR_FAILED_UPDATE_DELIVER_SIGNATURE_CANCEL);
		}

		// 인도 완료 표시 해제
		Long result2 = repairMapper.updateRepairDeliver(repairId, false);

		if (result2 != 1) {
			throw new CommonException(ExceptionCode.REPAIR_FAILED_UPDATE_DELIVER_SIGNATURE_CANCEL);
		}

		return "인도 취소되었습니다.";
	}

	@Transactional
	public ResponseEntity<byte[]> printRepairDeliver(User user, Long saleId) {
		try {
			JasperPrint jasperPrint = getRepairDeliverJasperPrint(user, saleId, false,
					"DELIVER");

			ByteArrayOutputStream baos = new ByteArrayOutputStream();

			JRPdfExporter exporter = new JRPdfExporter();
			exporter.setExporterInput(new SimpleExporterInput(jasperPrint));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(baos));

			exporter.exportReport();

			byte[] pdfBytes = baos.toByteArray();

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
	public ResponseEntity<List<byte[]>> previewRepairDeliver(User user, Long saleId) {
		try {
			JasperPrint jasperPrint = getRepairDeliverJasperPrint(user, saleId, true,
					"DELIVER");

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
	public JasperPrint getRepairDeliverJasperPrint(User paramUser, Long repairId,
			boolean isPreview, String type) {
		String jasperReportFileName = type.equals("RECEIPT") ? "repair_receipt.jrxml" :
				"repair_deliver.jrxml";

		try (InputStream jasperStream = new ClassPathResource(
				"reports/" + jasperReportFileName).getInputStream()) {
			JasperReport jasperReport = JasperCompileManager.compileReport(jasperStream);

			GetRepairDetailRes data = getRepairDetail(repairId);
			List<PaymentItemData> paymentItemListData = data.getPaymentItemInfo();

			if (data == null) {
				throw new CommonException(ExceptionCode.REPAIR_FAILED_PRINT_DELIVER);
			}

			if (!isPreview && !data.isDelivered()) {
				throw new CommonException(
						ExceptionCode.REPAIR_FAILED_PRINT_DELIVER_BY_CHANGE_DELIVER_STATUS);
			}

			RepairFileData signatureFileData;
			if (type.equals("RECEIPT")) {
				signatureFileData = repairMapper.getRepairReceiptByRepairId(repairId);
			} else {
				signatureFileData = repairMapper.getRepairDeliverByRepairId(repairId);
			}
			Resource signature = null;
			if (signatureFileData != null) {
				signature = commonFileService.getResource("repair", signatureFileData.getFileKey());
			}

			// 가맹점 정보
			Franchise franchise = franchiseService.getFranchiseDetail(data.getFranchiseId().intValue());

			// 출고담당자 정보 및 서명 파일
			User outgoingManagerUser = userMapper.findById(paramUser.getUserId());
			UserFile outgoingManagerSignFile =
					userService.downloadUserSignFile(Long.valueOf(outgoingManagerUser.getUserId()));
			Resource outgoingManagerSignature = null;
			if (outgoingManagerSignFile != null) {
				outgoingManagerSignature = commonFileService.getResource("user",
						outgoingManagerSignFile.getFileKey());
			}

			// 총괄담당자 정보 및 서명 파일
			ChargeRes managerUser = customerService.getFranchiseOwner(data.getFranchiseId().intValue());
			Resource managerSignature = null;

			if (managerUser != null) {
				UserFile managerSignFile =
						userService.downloadUserSignFile((long) managerUser.getUserId());
				if (managerSignFile != null) {
					managerSignature = commonFileService.getResource("user", managerSignFile.getFileKey());
				}
			}

			Map<String, Object> parameters = new HashMap<>();

			// 결제 취소 건은 합산에서 제외
			Long cashPayAmount = paymentItemListData.stream()
					.filter(item -> !item.isPayStatus() && item.getPaymentType() != null
							&& item.getPaymentType() == 2)
					.map(PaymentItemData::getPayAmount)
					.filter(Objects::nonNull)
					.mapToLong(Long::longValue)
					.sum();

			Long cardPayAmount = paymentItemListData.stream()
					.filter(item -> !item.isPayStatus() && item.getPaymentType() != null
							&& item.getPaymentType() == 1)
					.map(PaymentItemData::getPayAmount)
					.filter(Objects::nonNull)
					.mapToLong(Long::longValue)
					.sum();

			Long totalAmount = cashPayAmount + cardPayAmount;

			// 공급가액
			Long supplyAmount = Math.round(totalAmount / 1.1);

			// VAT
			Long vatAmount = totalAmount - supplyAmount;

			// 로고 이미지
			BufferedImage logoImage = ImageIO.read(
					Objects.requireNonNull(getClass().getResourceAsStream("/reports/logo/logo.png"))
			);
			parameters.put("logoImage", logoImage);

			// 출고담당자명 및 출고담당자 서명 이미지
			parameters.put("outgoingManagerName", outgoingManagerUser.getName());
			BufferedImage outgoingManagerSignatureImage = null;
			if (!isPreview) {
				try (InputStream is = outgoingManagerSignature.getInputStream()) {
					outgoingManagerSignatureImage = ImageIO.read(is);
				} catch (Exception e) {
				}
			}
			parameters.put("outgoingManagerSignature", outgoingManagerSignatureImage);

			// 총괄담당자명 및 총괄담당자 서명 이미지
			parameters.put("managerName", Objects.nonNull(managerUser) ? managerUser.getName() : "");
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

			parameters.put("productFullname", itemDataWithProductFullname(data.getHearingAidInfo()));

			SaleDetailItemData saleDetailItemData =
					saleService.getSaleDetailItemData(data.getHearingAidInfo().getSaleDetailId());

			if (saleDetailItemData != null) {
				parameters.put("warrantyPeriod", saleDetailItemData.getWarrantyPeriod().toString());
				parameters.put("serialNumber", saleDetailItemData.getSerialNumber());
			} else {
				parameters.put("warrantyPeriod", null);
				parameters.put("serialNumber", null);
			}

			parameters.put("productSymptomsAidStatusName", data.getProductSymptomsAidStatusName());
			parameters.put("productSymptomsSoundQualityName", data.getProductSymptomsSoundQualityName());
			parameters.put("productSymptomsFunctionName", data.getProductSymptomsFunctionName());
			parameters.put("productSymptomsShellStatusName", data.getProductSymptomsShellStatusName());

			parameters.put("totalAmount", totalAmount);
			parameters.put("supplyAmount", supplyAmount);
			parameters.put("vatAmount", vatAmount);
			parameters.put("paidAmount", totalAmount);
			parameters.put("saleAmount", totalAmount);
			parameters.put("cashPayAmount", cashPayAmount);
			parameters.put("cardPayAmount", cardPayAmount);
			parameters.put("customerName", data.getCustomerName());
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
					data.getDeliveredDate() != null
							? data.getDeliveredDate().format(formatter)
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
	private String itemDataWithProductFullname(CustomerHearingAid original) {
		ProductDetailResponse item = original.getProductDetailData();
		StringBuilder text = new StringBuilder();

		// 방향 텍스트
		if (original.getSide() != null && !original.getSide().isEmpty()) {
			text.append(original.getSide());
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

		return text.toString();
	}

	@Transactional(readOnly = true)
	public byte[] excelDownload(GetRepairListReq req) throws java.io.IOException {
		// 전체 데이터 조회를 위한 새 요청 객체 생성
		GetRepairListReq excelReq = GetRepairListReq.builder()
				.franchiseId(req.getFranchiseId())
				.startDate(req.getStartDate())
				.endDate(req.getEndDate())
				.keyword(req.getKeyword())
				.build();

		// 페이지네이션 파라미터 설정 (전체 조회)
		excelReq.setLimit(Integer.MAX_VALUE);
		excelReq.setPageNo(1);
		excelReq.setSortBy(req.getSortBy());
		excelReq.setSortDir(req.getSortDir());

		applyRepairListOrderBy(excelReq);
		List<RepairListItemData> datas = repairMapper.getRepairList(excelReq);

		// ExcelBuilder 사용하여 엑셀 생성
		com.hanahearing.common.utils.ExcelUtils.ExcelBuilder builder =
				com.hanahearing.common.utils.ExcelUtils.createExcelBuilder("수리목록");

		// 헤더 정의
		String[] headers = {
				"순번", "수리접수일자", "상품명", "고객명", "수량", "상태", "결제금액(원)"
		};
		builder.createHeaders(headers);

		// 데이터 행 추가
		int rowNum = 1;
		for (RepairListItemData data : datas) {
			Object[] rowData = {
					rowNum++,                           // 순번
					data.getRepairDate(),               // 수리접수일자
					data.getProductName(),              // 상품명
					data.getCustomerName(),             // 고객명
					data.getCount(),          // 수량
					convertRepairStatus(data.getRepairStatus()), // 상태
					data.getRepairPrice() != null ? data.getRepairPrice() : "0"  // 결제금액(원)
			};
			builder.addDataRow(rowData);
		}

		// 열 너비 자동 조정 후 빌드
		return builder.autoSizeColumns().build();
	}

	/**
	 * 수리 상태 변환
	 */
	private String convertRepairStatus(String status) {
		if (status == null) {
			return "";
		}
		switch (status) {
			case "DELIVERED":
				return "인도완료";
			case "PAID":
				return "결제완료";
			case "PENDING":
				return "결제 전";
			default:
				return status;
		}
	}
}
