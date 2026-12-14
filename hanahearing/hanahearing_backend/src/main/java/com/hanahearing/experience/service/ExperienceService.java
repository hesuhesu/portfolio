package com.hanahearing.experience.service;

import com.hanahearing.common.utils.PromotionPriceApplicator;
import com.hanahearing.common.valid.UserFranchiseAccess;
import com.hanahearing.customer.dto.ChargeRes;
import com.hanahearing.customer.dto.CustomerRes;
import com.hanahearing.customer.dto.UpdateCustomerTypeEnum;
import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.customer.service.servicejourney.integration.OnsiteExperienceChecklistHook;
import com.hanahearing.customer.service.servicejourney.integration.SaleExperiencePdfPrintJourneyHook;
import com.hanahearing.domain.*;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.experience.dto.ExperienceTypeEnum;
import com.hanahearing.experience.dto.model.*;
import com.hanahearing.experience.dto.request.*;
import com.hanahearing.experience.dto.response.GetExperiencePresaleListRes;
import com.hanahearing.experience.mapper.ExperienceMapper;
import com.hanahearing.filemanagement.Service.CommonFileService;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.franchise.service.FranchiseService;
import com.hanahearing.incoming.mapper.IncomingMapper;
import com.hanahearing.inventory.service.InventoryService;
import com.hanahearing.orders.mapper.OrdersMapper;
import com.hanahearing.orders.strategy.FranchisePriceStrategy;
import com.hanahearing.product.dto.ProductDetailData;
import com.hanahearing.product.mapper.ProductMapper;
import com.hanahearing.returns.dto.model.InsertReturnsItemData;
import com.hanahearing.returns.dto.request.InsertReturnsReq;
import com.hanahearing.returns.service.ReturnsService;
import com.hanahearing.sale.dto.model.SaleDetailItemData;
import com.hanahearing.sms.SmsUtil;
import com.hanahearing.sms.scheduled.service.SmsScheduledService;
import com.hanahearing.user.mapper.UserMapper;
import com.hanahearing.user.service.UserService;
import com.hanahearing.van.dto.model.InsertSalesPurchaseHistoryData;
import com.hanahearing.van.dto.model.PaymentItemData;
import com.hanahearing.van.dto.model.RequestPaymentReceiveData;
import com.hanahearing.van.service.RequestPaymentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import net.sf.jasperreports.engine.*;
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

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.sql.Timestamp;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.List;
import java.util.concurrent.atomic.AtomicReference;
import java.util.stream.Collectors;

import static com.hanahearing.common.utils.FranchiseCodeUtils.isDirectOwnedCenter;
import static com.hanahearing.common.utils.FranchiseCodeUtils.resolveHearingAidContractReportPath;
import static com.hanahearing.common.utils.StringProcessingUtils.formatPhoneNumber;
import static com.hanahearing.filemanagement.manager.CommonFileManager.*;
import static com.hanahearing.van.util.RequestPaymentUtil.cancelPaymentStatusCodeChecker;
import static com.hanahearing.van.util.RequestPaymentUtil.requestPaymentStatusCodeChecker;

@Service
@RequiredArgsConstructor
@Slf4j
public class ExperienceService {

	private final ExperienceMapper experienceMapper;
	private final ProductMapper productMapper;
	private final InventoryService inventoryService;
	private final RequestPaymentService requestPaymentService;
	private final CustomerService customerService;
	private final CommonFileService commonFileService;
	private final FranchiseService franchiseService;
	private final FranchiseMapper franchiseMapper;
	private final UserService userService;
	private final UserMapper userMapper;
	private final SmsScheduledService smsScheduledService;
	private final SmsUtil smsUtil;
	private final IncomingMapper incomingMapper;
	private final OrdersMapper ordersMapper;
	private final ReturnsService returnsService;
	private final SaleExperiencePdfPrintJourneyHook pdfPrintJourneyHook;
	private final OnsiteExperienceChecklistHook onsiteExperienceChecklistHook;

	public List<ExperienceCalendarData> getExperienceCalendar(GetExperienceCalendarReq req) {
		List<ExperienceCalendarData> experienceCalendarList =
				experienceMapper.getExperienceCalendar(req);

		experienceCalendarList.forEach(experience -> {
			// 기존 단일 상품 정보 (하위 호환성)
			if (experience.getProductId() != null) {
				experience.setProductDetailData(
						productMapper.findProductInfoByProductId(experience.getProductId()));
			}

			// 다중 아이템 조회 추가
			List<ExperienceDetailItemData> itemDataList =
					experienceMapper.getExperienceDetailsByExperienceId(experience.getExperienceId());
			itemDataList.forEach(item -> {
				if (item.getProductId() != null) {
					item.setProductDetailData(productMapper.findProductInfoByProductId(item.getProductId()));
				}
			});
			experience.setItemDataList(itemDataList);
		});

		return experienceCalendarList;
	}

	public ExperienceDetailData getExperienceDetail(Long experienceId) {
		ExperienceDetailData result = experienceMapper.getExperienceDetail(experienceId);

		// 기존 단일 재고 정보 (하위 호환성)
		if (result.getProductId() != null) {
			result.setProductDetailData(productMapper.findProductInfoByProductId(result.getProductId()));
		}
		result.setPaymentItemInfo(
				experienceMapper.getExperiencePaymentItemByExperienceId(experienceId));
		result.setFileList(experienceMapper.getExperienceFile(experienceId));

		// 다중 아이템 조회
		List<ExperienceDetailItemData> itemDataList =
				experienceMapper.getExperienceDetailsByExperienceId(experienceId);
		itemDataList.forEach(item -> {
			if (item.getProductId() != null) {
				item.setProductDetailData(productMapper.findProductInfoByProductId(item.getProductId()));
			}
		});
		result.setItemDataList(itemDataList);

		// 체험 동의서 조회
		ExperienceAcceptanceData experienceAcceptanceData =
				experienceMapper.getExperienceAcceptanceDataOne(experienceId);
		result.setExperienceAcceptance(experienceAcceptanceData);

		return result;
	}

	public List<ExperienceCardData> getExperienceForCustomerMiddleCard(GetCustomerMiddleCardReq req) {
		List<ExperienceCardData> experienceCardDataList =
				experienceMapper.getExperienceForCustomerMiddleCard(req);

		experienceCardDataList.forEach(experienceCardData -> {
			// 기존 단일 상품 정보 (하위 호환성)
			if (experienceCardData.getProductId() != null) {
				experienceCardData.setProductDetailData(
						productMapper.findProductInfoByProductId(experienceCardData.getProductId()));
			}

			experienceCardData.setPaymentItemInfo(experienceMapper.getExperiencePaymentItemByExperienceId(
					experienceCardData.getExperienceId()));

			experienceCardData.setFileList(
					experienceMapper.getExperienceFile(experienceCardData.getExperienceId()));

			// 다중 아이템 조회 추가
			List<ExperienceDetailItemData> itemDataList =
					experienceMapper.getExperienceDetailsByExperienceId(experienceCardData.getExperienceId());
			itemDataList.forEach(item -> {
				if (item.getProductId() != null) {
					item.setProductDetailData(productMapper.findProductInfoByProductId(item.getProductId()));
				}
			});
			experienceCardData.setItemDataList(itemDataList);

			// 체험 동의서 조회
			ExperienceAcceptanceData experienceAcceptanceData =
					experienceMapper.getExperienceAcceptanceDataOne(experienceCardData.getExperienceId());
			experienceCardData.setExperienceAcceptance(experienceAcceptanceData);
		});

		return experienceCardDataList;
	}

	@Transactional
	public Long insertExperience(InsertExperienceReq req, MultipartFile acceptance,
			MultipartFile idcopy, MultipartFile acceptanceSignature,
			MultipartFile acceptanceAgentSignature) {
		// 선수금 합계는 프론트에서 직접 전달 (experience.price)
		long totalDeposit = req.getPrice() != null ? req.getPrice() : 0L;
		boolean onsiteExperience = ExperienceTypeEnum.isCardOnly(req.getExperienceType());

		// 체험 건 등록
		Long result = experienceMapper.insertExperience(req);
		if (result != 1) {
			throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_INSERT);
		}

		Long experienceId = req.getExperienceId();

		// 각 아이템에 experienceId 설정 및 product에서 warranty_period, tax_type 채우기
		List<InsertExperienceItemData> itemDataList = req.getItemDataList();
		itemDataList.forEach(item -> {
			item.setExperienceId(experienceId);
			ProductDetailData product = productMapper.findProductInfoByProductId(item.getProductId());
			if (product != null) {
				item.setWarrantyPeriod(product.getWarrantyPeriod());
				item.setTaxType(product.getTaxType());
			}
			// 등록 단계는 판매가 미입력 정책이므로 null은 0으로 통일한다.
			if (item.getPayAmount() == null) {
				item.setPayAmount(0L);
			}
		});

		// 체험 상세 아이템 삽입
		if (!itemDataList.isEmpty()) {
			experienceMapper.insertExperienceDetailList(itemDataList);
		}

		// 체험 동의서 저장 (현장청음은 UI에서 생략)
		if (!onsiteExperience) {
			saveExperienceFile(acceptance, experienceId, "ACCEPTANCE");
			saveExperienceFile(idcopy, experienceId, "IDCOPY"); // 신분증 사본
			saveExperienceFile(acceptanceSignature, experienceId, "ACCEPTANCE_SIG"); // 체험 동의서 서명
			saveExperienceFile(acceptanceAgentSignature, experienceId, "ACCEPTANCE_AGENT_SIG"); // 체험 동의서 대리인 서명
		}

		// 체험 동의서 정보 삽입
		req.getExperienceAcceptance().setExperienceId(experienceId);
		if (!onsiteExperience) {
			experienceMapper.insertExperienceAcceptance(req.getExperienceAcceptance());
		}

		// 각 재고의 상태를 체험 대기(6)로 변경 및 방향 업데이트 (현장청음·선결제는 스킵)
		if (!onsiteExperience) {
			for (InsertExperienceItemData item : itemDataList) {
				if (item.getInventoryId() != null) {
					inventoryService.updateInventorySaleStatus(item.getInventoryId(), 6);
					inventoryService.updateInventorySide(item.getInventoryId(), item.getSide());
				} else {
					log.info("체험 선결제 품목 등록 - experienceId: {}, productId: {}",
							experienceId, item.getProductId());
				}
			}
		}

		// 선수금 0원 시: 기존 결제 API 재사용 (현장청음은 결제·재고·판매 프로세스 생략)
		if (totalDeposit == 0L && !onsiteExperience) {
			RequestExperiencePaymentReq paymentReq = RequestExperiencePaymentReq.builder()
					.experienceId(experienceId)
					.paidAmount(0.0)
					.paymentType(2)
					.installmentMonth("00")
					.registeredBy(req.getManagerId().intValue())
					.paidAmountNoTax(0.0)
					.paidAmountTax(0.0)
					.requestPaymentReceiveData(null)
					.build();
			requestExperiencePayment(paymentReq);
		}

		// T 기간 만료 안내(E) 예약 — 현장청음 제외
		if (!onsiteExperience) {
			scheduleExperienceExpirySms(experienceId, false);
		}

		return experienceId;
	}

	@Transactional
	public Long updateExperience(UpdateExperienceReq req, MultipartFile acceptance,
			MultipartFile idcopy, MultipartFile acceptanceSignature,
			MultipartFile acceptanceAgentSignature) {
		Long experienceId = req.getExperienceId();
		boolean onsiteExperience = ExperienceTypeEnum.isCardOnly(req.getExperienceType());
		ExperienceDetailData data = getExperienceDetail(req.getExperienceId());
		List<ExperienceFileData> fileList = data.getFileList();
		List<ExperienceDetailItemData> oldItemDataList = data.getItemDataList();

		// 결제가 하나라도 있으면: 품목 판매가 합계는 누적 결제액(취소 제외) 미만으로 내릴 수 없음
		long totalPaidAmount = data.getPaymentItemInfo() != null
				? data.getPaymentItemInfo().stream()
					.filter(x -> x != null && !x.isPayStatus())
					.mapToLong(p -> p.getPayAmount() != null ? p.getPayAmount() : 0L)
					.sum()
				: 0L;
		long newItemSaleTotal = req.getItemDataList().stream()
				.mapToLong(i -> i.getPayAmount() != null ? i.getPayAmount() : 0L)
				.sum();

		if (totalPaidAmount > 0L && (newItemSaleTotal < totalPaidAmount)) {
			throw new CommonException(ExceptionCode.EXPERIENCE_SALE_PRICE_BELOW_PAID_TOTAL);
		}

		// 결제가 하나라도 있으면: 각각의 과세/영세 누적 결제액 미만으로 내릴 수 없음
		if (totalPaidAmount > 0L) {
			long paidNoTax = data.getPaymentItemInfo().stream()
					.filter(x -> x != null && !x.isPayStatus())
					.mapToLong(p -> p.getPaidAmountNoTax() != null ? p.getPaidAmountNoTax() : 0L)
					.sum();
			long paidTax = data.getPaymentItemInfo().stream()
					.filter(x -> x != null && !x.isPayStatus())
					.mapToLong(p -> p.getPaidAmountTax() != null ? p.getPaidAmountTax() : 0L)
					.sum();

			// 새 품목의 taxType을 확인하기 위해 product 정보 조회
			long newNoTax = 0L;
			long newTax = 0L;
			for (var item : req.getItemDataList()) {
				ProductDetailData product = productMapper.findProductInfoByProductId(item.getProductId());
				String taxType = product != null ? product.getTaxType() : null;
				long amount = item.getPayAmount() != null ? item.getPayAmount() : 0L;
				if ("Z".equals(taxType) || "2".equals(taxType)) {
					newNoTax += amount;
				} else if ("T".equals(taxType) || "1".equals(taxType)) {
					newTax += amount;
				}
			}

			if (newNoTax < paidNoTax || newTax < paidTax) {
				throw new CommonException(ExceptionCode.EXPERIENCE_TAX_AMOUNT_BELOW_PAID_TOTAL);
			}
		}

		// 체험 건 수정 (선수금 price는 수정 불가 — 등록 시에만 저장)
		Long result = experienceMapper.updateExperience(req, data.getPaidAt() != null);
		if (result != 1) {
			throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE);
		}

		// 기존 재고 상태 원복 (AVAILABLE로 변경, 현장청음·선결제 제외)
//		if (!onsiteExperience) {
//			for (ExperienceDetailItemData oldItem : oldItemDataList) {
//				if (oldItem.getInventoryId() != null) {
//					inventoryService.updateInventorySaleStatus(oldItem.getInventoryId(), 1);
//				}
//			}
//		}

		List<ExperienceDetailItemData> originalItems = oldItemDataList;
		List<InsertExperienceItemData> newItemDataList = req.getItemDataList();

		newItemDataList.forEach(x -> {
			x.setExperienceId(experienceId);
			ProductDetailData product = productMapper.findProductInfoByProductId(x.getProductId());
			if (product != null) {
				x.setWarrantyPeriod(product.getWarrantyPeriod());
				x.setTaxType(product.getTaxType());
			}
			if (x.getPayAmount() == null) {
				x.setPayAmount(0L);
			}
		});

		Set<Long> originalIds = originalItems.stream()
				.map(ExperienceDetailItemData::getExperienceDetailId)
				.collect(Collectors.toSet());

		Set<Long> newIds = newItemDataList.stream()
				.map(InsertExperienceItemData::getExperienceDetailId)
				.filter(Objects::nonNull)
				.collect(Collectors.toSet());

		List<InsertExperienceItemData> addedItems = newItemDataList.stream()
				.filter(item -> item.getExperienceDetailId() == null
						|| !originalIds.contains(item.getExperienceDetailId()))
				.toList();

		List<ExperienceDetailItemData> deletedItems = originalItems.stream()
				.filter(item -> !newIds.contains(item.getExperienceDetailId()))
				.toList();

		List<InsertExperienceItemData> updatedItems = newItemDataList.stream()
				.filter(item -> item.getExperienceDetailId() != null
						&& originalIds.contains(item.getExperienceDetailId()))
				.toList();

		if (!deletedItems.isEmpty()) {
			deletedItems.forEach(x -> {
				try {
					if (!onsiteExperience && x.getInventoryId() != null) {
						inventoryService.updateInventorySaleStatus(x.getInventoryId(), 1);
					}

					ordersMapper.clearExperienceDetailIdByExperienceDetailId(
							x.getExperienceDetailId());
					experienceMapper.deleteExperienceDetailItemByExperienceDetailId(
							x.getExperienceDetailId());
				} catch (Exception e) {
					throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE);
				}
			});
		}

		if (!updatedItems.isEmpty()) {
			updatedItems.forEach(x -> {
				UpdateExperienceItemData item = UpdateExperienceItemData.builder()
						.experienceDetailId(x.getExperienceDetailId())
						.side(x.getSide())
						.color(x.getColor())
						.warrantyPeriod(x.getWarrantyPeriod())
						.payAmount(x.getPayAmount())
						.build();
				try {
					Long updateResult = experienceMapper.updateExperienceDetailItem(item);
					if (updateResult != 1) {
						throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE);
					}
				} catch (CommonException e) {
					throw e;
				} catch (Exception e) {
					throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE);
				}
			});
		}

		if (!addedItems.isEmpty()) {
			addedItems.forEach(x -> {
				try {
					x.setExperienceId(experienceId);
					Long insertResult = experienceMapper.insertExperienceDetailItem(x);
					if (insertResult != 1) {
						throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE);
					}
					if (!onsiteExperience && x.getInventoryId() != null) {
						inventoryService.updateInventorySaleStatus(
								x.getInventoryId(),
								resolveExperienceInventorySaleStatus(data));
					}
				} catch (CommonException e) {
					throw e;
				} catch (Exception e) {
					throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE);
				}
			});
		}

		if (!onsiteExperience) {
			reapplyInventorySaleStatusForExperience(getExperienceDetail(experienceId));
		}

		// sale_amount가 이미 저장된 상태(분할 판매 결제 진행 중)에서 품목 pay_amount 합이 바뀌면
		// requestExperiencePayment의 미수금(sale_amount - paid)과 맞추기 위해 상위 컬럼을 동기화한다.
		if (data.getSaleAmount() != null) {
			long syncedSaleTotal = newItemDataList.stream()
					.mapToLong(i -> i.getPayAmount() != null ? i.getPayAmount() : 0L)
					.sum();
			Long saleSyncResult = experienceMapper.updateExperienceSaleAmount(experienceId,
					syncedSaleTotal);
			if (saleSyncResult != 1) {
				throw new CommonException(ExceptionCode.DATABASE_ERROR);
			}
		}

		// 품목 변경 시 매출입 내역 content 상품명 갱신
		List<Long> oldProductIds = oldItemDataList.stream()
				.map(ExperienceDetailItemData::getProductId).sorted().toList();
		List<Long> newProductIds = newItemDataList.stream()
				.map(InsertExperienceItemData::getProductId).sorted().toList();
		if (!oldProductIds.equals(newProductIds) && data.getCustomerName() != null) {
			ExperienceDetailData freshData = getExperienceDetail(experienceId);
			List<String> newProductNames = freshData.getItemDataList().stream()
					.map(ExperienceDetailItemData::getProductName).toList();
			requestPaymentService.updateHistoryContentOnItemChange(
					"experience", experienceId, data.getCustomerName(), newProductNames);
		}

		// ====== 이하 결제 완료/취소 처리 (현장청음은 해당 없음) ======

		if (onsiteExperience) {
			return experienceId;
		}

		// 판매가 = 결제금액일 경우 결제 완료 처리 (선수금 포함 전체 활성 결제 기준)
		if (newItemSaleTotal == totalPaidAmount && totalPaidAmount > 0) {
			Long result2 = experienceMapper.updateExperienceSaleStatus(req.getExperienceId(),
					LocalDate.now());

			if (result2 != 1) {
				throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE);
			}

			ExperienceDetailData experienceDetailData = getExperienceDetail(req.getExperienceId());

			// 재고 판매 상태 판매 완료(3)로 변경 (선결제 제외)
			for (ExperienceDetailItemData item : experienceDetailData.getItemDataList()) {
				if (item.getInventoryId() != null) {
					inventoryService.updateInventorySaleStatus(item.getInventoryId(), 3);
				}
			}

			// 고객 상태를 SALE로 변경 및 보유 보청기 제거 후 추가
			customerService.deleteHearingAidsByExperienceId(experienceId);

			customerService.updateCustomerTypeInExperience(experienceDetailData.getCustomerId(),
					UpdateCustomerTypeEnum.SALE, experienceDetailData);

			// 판매완료: E 취소 + 점검/보증(C2/W2) 기간에 맞게 재등록
			registerExperienceSaleScheduledSms(
					experienceDetailData, req.getIsSkipSend());
		}

		// ====== 판매가 != 결제금액일 경우 결제 중 상태로 처리 ======

		if (data.getSaleAt() != null && newItemSaleTotal > totalPaidAmount) {
			Long result2 = experienceMapper.updateExperienceSaleStatus(req.getExperienceId(),
					null);

			if (result2 != 1) {
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
			}

			// sale_amount도 null로 초기화 (2차 결제 취소 시 다시 입력받기 위함)
			Long result3 = experienceMapper.updateExperienceSaleAmount(req.getExperienceId(), null);

			if (result3 != 1) {
				throw new CommonException(ExceptionCode.DATABASE_ERROR);
			}

			ExperienceDetailData experienceDetailData = getExperienceDetail(req.getExperienceId());

			// 재고 판매 상태 체험 중(7)으로 변경 (선결제 제외)
			for (ExperienceDetailItemData item : experienceDetailData.getItemDataList()) {
				if (item.getInventoryId() != null) {
					inventoryService.updateInventorySaleStatus(item.getInventoryId(), 7);
				}
			}

			// 보유 보청기 제거 (2차 결제로 추가된 것 삭제)
			customerService.deleteHearingAidsByExperienceId(experienceId);

			// 고객 상태는 체험 중 상태로 (이전 판매/체험 건 확인 후 결정)
			customerService.updateCustomerTypeInExperience(experienceDetailData.getCustomerId(),
					UpdateCustomerTypeEnum.EXPERIENCE, experienceDetailData);

			// 판매 해제: C2/W2 취소 + E 재예약 (하단 공통 E 재예약과 중복되어도 안전)
			restoreExperienceExpiryAfterSaleCleared(
					experienceId, experienceDetailData.getFranchiseId(), req.getIsSkipSend());
		}

		// ====== 이하 파일 처리 ======

		// 체험 동의서 기존 파일 있고, 새 파일 있거나 삭제 여부 true일 때 삭제
		if (fileList.stream().anyMatch(x -> x.getFileType().equals("ACCEPTANCE")) &&
				(acceptance != null || Boolean.TRUE.equals(req.getAcceptanceRemoveFlag()))) {
			ExperienceFileData previousAcceptance =
					fileList.stream().filter(x -> x.getFileType().equals("ACCEPTANCE")).findFirst().get();

			deleteFile(previousAcceptance.getFileKey(), previousAcceptance.getFileOrgName(),
					previousAcceptance.getFileUrl());

			Long result2 =
					experienceMapper.deleteExperienceFile(previousAcceptance.getExperienceFileId());
			if (result2 != 1) {
				throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE);
			}
		}

		// 체험 동의서 새 파일 있을 때 저장
		saveExperienceFile(acceptance, experienceId, "ACCEPTANCE");

		// 신분증 사본 기존 파일 있고, 새 파일 있거나 삭제 여부 true일 때 삭제
		if (fileList.stream().anyMatch(x -> x.getFileType().equals("IDCOPY")) &&
				(idcopy != null || Boolean.TRUE.equals(req.getIdcopyRemoveFlag()))) {
			ExperienceFileData previousIdcopy =
					fileList.stream().filter(x -> x.getFileType().equals("IDCOPY")).findFirst().get();

			deleteFile(previousIdcopy.getFileKey(), previousIdcopy.getFileOrgName(),
					previousIdcopy.getFileUrl());

			Long result2 =
					experienceMapper.deleteExperienceFile(previousIdcopy.getExperienceFileId());
			if (result2 != 1) {
				throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE);
			}
		}

		// 신분증 사본 새 파일 있을 때 저장
		saveExperienceFile(idcopy, experienceId, "IDCOPY");

		// T 동의 정보 수정
		Long result3 =
				experienceMapper.updateExperienceAcceptance(req.getExperienceAcceptance());
		if (result3 == 1) {
			// pass
		} else if (result3 == 0) {
			Long result4 = experienceMapper.insertExperienceAcceptance(req.getExperienceAcceptance());
			if (result4 != 1) {
				throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE);
			}
		} else {
			throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE);
		}

		// T 동의 정보 서명 파일 있고, 새 파일 있거나 삭제 여부 true일 때 삭제
		if (fileList.stream().anyMatch(x -> x.getFileType().equals("ACCEPTANCE_SIG")) &&
				(acceptanceSignature != null || Boolean.TRUE.equals(req.getIdcopyRemoveFlag()))) {
			ExperienceFileData previous =
					fileList.stream().filter(x -> x.getFileType().equals("ACCEPTANCE_SIG")).findFirst().get();

			deleteFile(previous.getFileKey(), previous.getFileOrgName(),
					previous.getFileUrl());

			Long result4 =
					experienceMapper.deleteExperienceFile(previous.getExperienceFileId());
			if (result4 != 1) {
				throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE);
			}
		}

		// T 동의 정보 서명 파일 있을 때 저장
		saveExperienceFile(acceptanceSignature, experienceId, "ACCEPTANCE_SIG");

		// T 동의 정보 법정대리인 서명 파일 있고, 새 파일 있거나 삭제 여부 true일 때 삭제
		if (fileList.stream().anyMatch(x -> x.getFileType().equals("ACCEPTANCE_AGENT_SIG")) &&
				(acceptanceAgentSignature != null || Boolean.TRUE.equals(req.getIdcopyRemoveFlag()))) {
			ExperienceFileData previous =
					fileList.stream().filter(x -> x.getFileType().equals("ACCEPTANCE_AGENT_SIG")).findFirst()
							.get();

			deleteFile(previous.getFileKey(), previous.getFileOrgName(),
					previous.getFileUrl());

			Long result4 =
					experienceMapper.deleteExperienceFile(previous.getExperienceFileId());
			if (result4 != 1) {
				throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE);
			}
		}

		// T 동의 정보 법정대리인 서명 파일 있을 때 저장
		saveExperienceFile(acceptanceAgentSignature, experienceId, "ACCEPTANCE_AGENT_SIG");

		// T 기간 만료 안내(E): 종료일·구분 반영 후 재예약 (현장청음이면 취소만)
		cancelExperienceExpirySms(experienceId, data.getFranchiseId());
		if (!onsiteExperience) {
			scheduleExperienceExpirySms(experienceId, Boolean.TRUE.equals(req.getIsSkipSend()));
		}

		return req.getExperienceId();
	}

	@Transactional
	public String requestExperiencePayment(RequestExperiencePaymentReq req) {
		// 단말기 응답 데이터
		RequestPaymentReceiveData requestPaymentReceiveData =
				req.getRequestPaymentReceiveData();

		// 단말기 응답 에러 처리
		if (req.getPaymentType().equals(1)) {
			// 결제 요청 결과 예외 처리
			requestPaymentStatusCodeChecker(requestPaymentReceiveData);
		}

		ExperienceDetailData experienceDetailData = getExperienceDetail(req.getExperienceId());

		// 결제 금액 검증
		// 보증금: experience.price 합계 컬럼 사용
		Double depositAmount = experienceDetailData.getPrice() != null
				? experienceDetailData.getPrice().doubleValue() : 0.0;

		// 이미 결제된 금액 계산 (취소되지 않은 결제만)
		Double paidAmount = experienceDetailData.getPaymentItemInfo().stream()
				.filter(x -> !x.isPayStatus())  // 취소되지 않은 결제만
				.mapToDouble(PaymentItemData::getPayAmount)
				.sum();

		// item 판매가 합계(백엔드 기준 최종 판매금액 후보)
		long itemSaleAmount = experienceDetailData.getItemDataList().stream()
				.mapToLong(item -> item.getPayAmount() != null ? item.getPayAmount() : 0L)
				.sum();

		// 2차 결제 여부로 1차/2차+ 구분
		// - 기본: 취소되지 않은 결제 이력이 있으면 2차+
		// - 호환: 과거 클라이언트가 첫 요청에 saleAmount를 함께 보내는 경우도 2차+로 간주
		boolean isAfterPayment = experienceDetailData.getPaymentItemInfo().stream()
				.anyMatch(x -> !x.isPayStatus())
				|| req.getSaleAmount() != null;

		boolean isFirstPayment =
				experienceDetailData.getPaymentItemInfo().stream().noneMatch(x -> !x.isPayStatus());

		// 미수금 계산 (선수금 포함 활성 결제 전액을 판매 납부 누적으로 반영)
		Double unpaidAmount;
		if (experienceDetailData.getSaleAmount() != null) {
			// sale_amount 저장 이후: 총 판매금액 - 활성 결제 누적
			unpaidAmount = experienceDetailData.getSaleAmount() - paidAmount;
		} else if (isAfterPayment) {
			// 첫 2차 결제 직전: DB 품목 판매가 합계 기준으로 계산
			unpaidAmount = itemSaleAmount - paidAmount;
		} else {
			// 체험 단계: 보증금 - 결제 금액
			unpaidAmount = depositAmount - paidAmount;
		}

		// 2차 결제 구간에서는 금액 검증보다 먼저 "판매가 입력 여부"를 확인한다.
		// (미입력 상태에서 미수금/초과결제 검증이 먼저 타면 예외 코드가 왜곡될 수 있음)
		if (isAfterPayment && experienceDetailData.getSaleAmount() == null) {
			if (itemSaleAmount <= 0) {
				throw new CommonException(ExceptionCode.EXPERIENCE_SALE_PRICE_NOT_SET);
			}
			if (itemSaleAmount < depositAmount) {
				throw new CommonException(ExceptionCode.EXPERIENCE_SALE_AMOUNT_TOO_LOW);
			}
		}

		// 검증 1: 전액 결제 완료 확인 (0원 선수금 1차 결제, 판매가=선수금 0원 결제 허용)
		boolean isZeroDepositFirstPayment = isFirstPayment && depositAmount == 0
				&& req.getPaidAmount() != null && req.getPaidAmount() == 0;
		// 판매가를 선수금과 동일하게 수정하여 미수금이 0이 된 후 0원 결제하는 경우 허용
		boolean isZeroBalancePayment = !isFirstPayment
				&& req.getPaidAmount() != null && req.getPaidAmount() == 0
				&& unpaidAmount <= 0;
		if (unpaidAmount <= 0 && !isZeroDepositFirstPayment && !isZeroBalancePayment) {
			throw new CommonException(ExceptionCode.EXPERIENCE_PAYMENT_ALREADY_COMPLETED);
		}

		// 검증 2: 0원 이하 결제 방지 (1차 결제, 판매가=선수금 0원 결제 제외)
		if (!isFirstPayment && !isZeroBalancePayment
				&& (req.getPaidAmount() == null || req.getPaidAmount() <= 0)) {
			throw new CommonException(ExceptionCode.EXPERIENCE_PAYMENT_INVALID_AMOUNT);
		}

		// 검증 3: 미수금 초과 방지
		if (req.getPaidAmount() > unpaidAmount) {
			throw new CommonException(ExceptionCode.EXPERIENCE_PAYMENT_AMOUNT_EXCEEDS_UNPAID);
		}

		// 검증 4: 보증금 1회 완납 (1차 결제 시)
		if (isFirstPayment && req.getPaidAmount() < depositAmount) {
			throw new CommonException(ExceptionCode.EXPERIENCE_DEPOSIT_MUST_FULL_PAYMENT);
		}

		// req 생성
		Long franchiseId = experienceDetailData.getFranchiseId();
		Integer type = 4;
		String details = "체험";

		// 판매 완료(미수금 0) 직전에는 DB 반영 전에 판매가 입력 여부를 먼저 검증한다.
		// 그렇지 않으면 sale_amount/결제이력 일부가 먼저 반영된 뒤 예외가 나서 상태 불일치가 생길 수 있다.
		Double unpaidAmountAfterPayment = unpaidAmount - req.getPaidAmount();
		if (isAfterPayment && Math.abs(unpaidAmountAfterPayment) < 0.01) {
			boolean allPricesSet = experienceDetailData.getItemDataList().stream()
					.allMatch(item -> item.getPayAmount() != null && item.getPayAmount() > 0);
			if (!allPricesSet) {
				throw new CommonException(ExceptionCode.EXPERIENCE_SALE_PRICE_NOT_SET);
			}
		}

		long paymentCount = experienceDetailData.getPaymentItemInfo().stream()
				.filter(x -> !x.isPayStatus())
				.count() + 1;

		String name =
				(experienceDetailData.getCustomerAlias() == null || experienceDetailData.getCustomerAlias().isBlank())
						? experienceDetailData.getCustomerName() : experienceDetailData.getCustomerAlias();
		String content = name
				+ " "
				+ experienceDetailData.getItemDataList().get(0).getProductName()
					+ (experienceDetailData.getItemDataList().size() > 1
					? " 외 " + (experienceDetailData.getItemDataList().size() - 1) + "개"
					: "")
				+ (isAfterPayment
				? " 체험 상품 판매 " + (paymentCount - 1) + "차"  // 2차+: "체험 1차", "체험 2차"...
				: " 체험 선수금");  // 1차: "선수금"
		String refTableName = "experience";
		Long refTablePk = req.getExperienceId();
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

		// 2차 결제일 경우: sale_amount 저장
		if (isAfterPayment && experienceDetailData.getSaleAmount() == null) {
			// sale_amount 저장
			Long updateResult = experienceMapper.updateExperienceSaleAmount(
					req.getExperienceId(),
					itemSaleAmount
			);

			if (updateResult != 1) {
				throw new CommonException(ExceptionCode.DATABASE_ERROR);
			}

			// 메모리 상의 experienceDetailData도 업데이트
			experienceDetailData.setSaleAmount(itemSaleAmount);
		}

		// 프론트엔드에서 품목별 taxType 기준으로 비례 분배한 값을 그대로 저장한다.
		// VAN 단말기에 전송된 값과 DB 저장값을 일치시켜 결제 취소 시 올바른 과세/영세 정보가 전송되도록 한다.
		Double paidAmountNoTax;
		Double paidAmountTax;

		if (req.getPaidAmountNoTax() != null && req.getPaidAmountTax() != null) {
			paidAmountNoTax = req.getPaidAmountNoTax();
			paidAmountTax = req.getPaidAmountTax();
		} else {
			paidAmountNoTax = 0.0;
			paidAmountTax = req.getPaidAmount();
		}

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
				.paidAmountNoTax(paidAmountNoTax)
				.paidAmountTax(paidAmountTax)
				.build();

		// 판매 히스토리 삽입
		Long result = 0L;

		if (totalAmount == 0 && !isFirstPayment) {
			result = 1L;
		} else {
			result = requestPaymentService.insertSalesPurchaseHistory(insertSalesPurchaseHistoryData);
		}

		// 히스토리 삽입 후 결제 완료 처리
		if (result == 1) {
			// 첫 결제일 경우 -> 체험 시작 처리 (paid_at 갱신 및 재고 체험 중(7) 상태 변경)
			if (isFirstPayment) {
				Long result2 = experienceMapper.updateExperiencePaidStatus(req.getExperienceId(),
						LocalDate.now());

				if (result2 != 1) {
					throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
				}

				// 재고 판매 상태 체험 중(7)으로 변경 (선결제 제외)
				for (ExperienceDetailItemData item : experienceDetailData.getItemDataList()) {
					if (item.getInventoryId() != null) {
						inventoryService.updateInventorySaleStatus(item.getInventoryId(), 7);
					}
				}

				// 고객 상태 변경
				customerService.updateCustomerTypeInExperience(experienceDetailData.getCustomerId(),
						UpdateCustomerTypeEnum.EXPERIENCE, experienceDetailData);
			}

			// ✅ 전액 결제 완료 시 -> 판매 완료 처리 (sale_at 갱신 및 재고 판매 완료(3) 상태 변경)
			// 2차 이상 결제에서만 saleAt 설정 (1차는 보증금만 있으므로 제외)
			if (isAfterPayment && Math.abs(unpaidAmountAfterPayment) < 0.01) {  // 부동소수점 오차 고려
				Long result2 = experienceMapper.updateExperienceSaleStatus(req.getExperienceId(),
						LocalDate.now());

				if (result2 != 1) {
					throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
				}

				// 재고 판매 상태 판매 완료(3)로 변경 — 최신 품목(선결제 입고 연결 포함) 기준으로 재적용
				ExperienceDetailData soldDetail = getExperienceDetail(req.getExperienceId());
				reapplyInventorySaleStatusForExperience(soldDetail);

				// 고객 상태를 SALE로 변경 및 보유 보청기 추가
				customerService.updateCustomerTypeInExperience(soldDetail.getCustomerId(),
						UpdateCustomerTypeEnum.SALE, soldDetail);

				// 판매완료: E 취소 + 점검/보증(C2/W2) 기간에 맞게 재등록
				registerExperienceSaleScheduledSms(soldDetail, req.getIsSkipSend());
			}

			return "결제되었습니다.";
		} else {
			throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
		}
	}

	@Transactional
	public String cancelExperiencePayment(CancelExperiencePaymentReq req) {
		Long experienceId = req.getExperienceId();
		Long salesPurchaseHistoryId = req.getSalesPurchaseHistoryId();
		String paymentType = req.getPaymentType();
		RequestPaymentReceiveData requestPaymentReceiveData = req.getRequestPaymentReceiveData();

		ExperienceDetailData experienceDetailData = getExperienceDetail(experienceId);
		List<PaymentItemData> paymentItemData = experienceDetailData.getPaymentItemInfo();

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
		Long result = requestPaymentService.deleteSaleHistory(salesPurchaseHistoryId, 44,
				req.getIsCancelSkipVan(), req.getUserId());

		if (result == 1) {
			ExperienceDetailData afterDeleteExperienceDetailData = getExperienceDetail(experienceId);
			List<PaymentItemData> afterDeletePaymentItemData =
					afterDeleteExperienceDetailData.getPaymentItemInfo();

			// 결제 취소 후에도 결제 완료 내역이 남아 있는지 판별(남아있다면 기존에 2회 결제된 건, 아니라면 1회 결제된 건)
			boolean hasRemainingPayments = afterDeletePaymentItemData.stream()
					.anyMatch(x -> !x.isPayStatus());

			// 결제 취소 후에도 결제 완료 내역이 남아있다면 -> 판매 처리 해제(sale_at 갱신 및 재고 체험 중(7) 상태 변경)
			if (hasRemainingPayments) {
				Long result2 = experienceMapper.updateExperienceSaleStatus(req.getExperienceId(),
						null);

				if (result2 != 1) {
					throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
				}

				// sale_amount도 null로 초기화 (2차 결제 취소 시 다시 입력받기 위함)
				Long result3 = experienceMapper.updateExperienceSaleAmount(req.getExperienceId(), null);

				if (result3 != 1) {
					throw new CommonException(ExceptionCode.DATABASE_ERROR);
				}

				// 재고 판매 상태 체험 중(7)으로 변경 (선결제 제외)
				for (ExperienceDetailItemData item : experienceDetailData.getItemDataList()) {
					if (item.getInventoryId() != null) {
						inventoryService.updateInventorySaleStatus(item.getInventoryId(), 7);
					}
				}

				// 보유 보청기 제거 (2차 결제로 추가된 것 삭제)
				customerService.deleteHearingAidsByExperienceId(experienceId);

				// 고객 상태는 체험 중 상태로 (이전 판매/체험 건 확인 후 결정)
				customerService.updateCustomerTypeInExperience(experienceDetailData.getCustomerId(),
						UpdateCustomerTypeEnum.EXPERIENCE, experienceDetailData);

				// 판매 상태 해제 시 C2/W2 취소 + 종료일 기준 E 재예약
				restoreExperienceExpiryAfterSaleCleared(
						experienceId, experienceDetailData.getFranchiseId(), false);
			}
			// 결제 취소 후에 결제 완료 내역이 없다면 -> 체험 대기 상태로 변경(paid_at 갱신 및 재고 체험 대기(6) 상태 변경)
			else {
				Long result2 = experienceMapper.updateExperiencePaidStatus(req.getExperienceId(),
						null);

				if (result2 != 1) {
					throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
				}

				// 결제가 모두 취소된 경우 판매 상태/금액을 초기화한다.
				// (sale_amount가 남아 있으면 이후 결제 시 이미 완료로 오판될 수 있어 함께 정리)
				Long result3 = experienceMapper.updateExperienceSaleStatus(req.getExperienceId(), null);
				if (result3 != 1) {
					throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
				}

				Long result4 = experienceMapper.updateExperienceSaleAmount(req.getExperienceId(), null);
				if (result4 != 1) {
					throw new CommonException(ExceptionCode.DATABASE_ERROR);
				}

				// 결제 취소 시 item 판매가(pay_amount)는 유지한다.
				// (재결제 시 기존 판매가를 그대로 활용하고, 수정 화면에서만 명시적으로 변경)

				// 결제 전부 취소된 경우에도 체험 판매로 생성된 보유 보청기는 삭제 처리한다.
				customerService.deleteHearingAidsByExperienceId(experienceId);

				// 재고 판매 상태 체험 대기(6)로 변경 (선결제 제외)
				for (ExperienceDetailItemData item : experienceDetailData.getItemDataList()) {
					if (item.getInventoryId() != null) {
						inventoryService.updateInventorySaleStatus(item.getInventoryId(), 6);
					}
				}

				// 고객 상태 변경
				customerService.updateCustomerTypeInExperience(experienceDetailData.getCustomerId(),
						UpdateCustomerTypeEnum.EXPERIENCE_CANCEL, experienceDetailData);

				// 결제 전부 취소: C2/W2·E 모두 정리 후, 종료일 남았으면 E만 기간에 맞게 재예약
				cancelExperienceSaleSms(experienceId, experienceDetailData.getFranchiseId());
				cancelExperienceSaleWarrantySms(experienceId, experienceDetailData.getFranchiseId());
				cancelExperienceExpirySms(experienceId, experienceDetailData.getFranchiseId());
				scheduleExperienceExpirySms(experienceId, false);
			}

			return "결제 취소되었습니다.";
		} else {
			throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
		}
	}

	@Transactional
	public String refundExperience(User user, RefundExperienceReq req) {
		Long experienceId = req.getExperienceId();

		ExperienceDetailData experienceDetailData = getExperienceDetail(experienceId);
		List<PaymentItemData> paymentItemData = experienceDetailData.getPaymentItemInfo();

		// 선수금(보증금) 합계: experience.price 사용
		long depositTotal = experienceDetailData.getPrice() != null
				? experienceDetailData.getPrice() : 0L;

		List<PaymentItemData> uncanceledPayments = paymentItemData.stream()
				.filter(x -> x != null && !x.isPayStatus())
				.toList();

		if (!uncanceledPayments.isEmpty()) {
			if (depositTotal == 0L && uncanceledPayments.size() == 1) {
				PaymentItemData first = uncanceledPayments.get(0);
				if (first.getPayAmount() != null && first.getPayAmount() == 0L) {
					// 선수금 0원인 경우: 1차(0원) 결제 건을 함께 취소
					requestPaymentService.deleteSaleHistory(first.getSalesPurchaseHistoryId(), 44, false,
							req.getUserId());
				} else {
					throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_REFUND_BY_NOT_CANCELED_PAYMENT);
				}
			} else {
				// 선수금 0이 아니거나, uncanceled가 2건 이상이면 기존처럼 체험 취소 불가
				throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_REFUND_BY_NOT_CANCELED_PAYMENT);
			}
		}

		// 인도 완료 건이면 인도 취소 (판매 취소와 동일)
		if (Boolean.TRUE.equals(experienceDetailData.getIsDelivered())) {
			deliverCancelExperience(experienceId);
		}

		Long result = experienceMapper.updateExperienceCanceledStatus(experienceId, LocalDate.now());

		if (result != 1) {
			throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_REFUND);
		}

		// 선결제 주문 연결 해제 (체험 수정 시와 동일)
		for (ExperienceDetailItemData detailItem : experienceDetailData.getItemDataList()) {
			if (detailItem.getExperienceDetailId() != null) {
				ordersMapper.clearExperienceDetailIdByExperienceDetailId(detailItem.getExperienceDetailId());
			}
		}

		List<RefundExperienceItemData> refundExperienceItemDataList = req.getRefundExperienceItemDataList();
		if (refundExperienceItemDataList == null || refundExperienceItemDataList.isEmpty()) {
			refundExperienceItemDataList = experienceDetailData.getItemDataList().stream()
					.map(item -> RefundExperienceItemData.builder()
							.inventoryId(item.getInventoryId())
							.refundType(item.getInventoryId() != null ? 1L : null)
							.build())
					.toList();
		}

		List<InsertReturnsItemData> returnsItemData = new ArrayList<>();

		refundExperienceItemDataList.forEach(refundExperienceItemData -> {
			if (refundExperienceItemData.getInventoryId() == null) {
				if (refundExperienceItemData.getRefundType() != null) {
					throw new CommonException(ExceptionCode.INVALID_VALUE,
							"선결제 품목은 재고 재등록 방법을 지정할 수 없습니다.");
				}
				log.info("체험 선결제 품목 취소 - 재고 복구 불필요, experienceId: {}", experienceId);
				return;
			}
			if (refundExperienceItemData.getRefundType() == null
					|| (refundExperienceItemData.getRefundType() != 1
					&& refundExperienceItemData.getRefundType() != 2)) {
				throw new CommonException(ExceptionCode.INVALID_VALUE,
						"재고 재등록 방법을 선택해주세요. (1: 재등록, 2: 공장 반품)");
			}

			inventoryService.updateInventorySaleStatus(refundExperienceItemData.getInventoryId(), 1);

			if (refundExperienceItemData.getRefundType() == 2) {
				returnsItemData.add(InsertReturnsItemData.builder()
						.inventoryId(refundExperienceItemData.getInventoryId())
						.remark(refundExperienceItemData.getRemark())
						.build());
			}
		});

		experienceMapper.clearExperienceDetailInventoryIdByExperienceId(experienceId);
		log.info("체험 취소 - experience_detail inventory_id NULL 처리, experienceId: {}", experienceId);

		if (!returnsItemData.isEmpty()) {
			InsertReturnsReq insertReturnsReq = InsertReturnsReq.builder()
					.franchiseId(experienceDetailData.getFranchiseId())
					.returnsItemData(returnsItemData)
					.returnsType("F")
					.experienceId(experienceDetailData.getExperienceId())
					.build();

			returnsService.insertReturns(user, insertReturnsReq);
		}

		// 2차 결제로 생성된 customer_hearing_aid soft delete (T착용 가상 목록은 selectExperienceCustomerHearingAid의 canceled_at 조건으로 제외)
		customerService.deleteHearingAidsByExperienceId(experienceId);

		// 고객 유형(체험 중 → 미구매 등) 정리 — 결제 전부 취소 시와 동일
		customerService.updateCustomerTypeInExperience(experienceDetailData.getCustomerId(),
				UpdateCustomerTypeEnum.EXPERIENCE_CANCEL, experienceDetailData);

		// 체험 취소: 판매예약(C2/W2)·만료안내(E) 전부 취소 (재등록 없음)
		cancelExperienceSaleSms(experienceId, experienceDetailData.getFranchiseId());
		cancelExperienceSaleWarrantySms(experienceId, experienceDetailData.getFranchiseId());
		cancelExperienceExpirySms(experienceId, experienceDetailData.getFranchiseId());

		// 마지막 현장청음이면 스텝6 체크만 해제. 스텝 완료는 유지
		onsiteExperienceChecklistHook.uncheckPreferenceIfNoRemainingOnsite(
				experienceDetailData.getCustomerId(),
				experienceDetailData.getExperienceType());

		return "취소되었습니다";
	}

	/**
	 * 판매완료 시: T만료(E) 취소 후 점검(C2)·보증(W2)을 판매일 기준으로 재등록.
	 */
	private void registerExperienceSaleScheduledSms(ExperienceDetailData detail, Boolean isSkipSend) {
		if (detail == null || detail.getExperienceId() == null || detail.getFranchiseId() == null) {
			return;
		}
		Long experienceId = detail.getExperienceId();
		Long franchiseId = detail.getFranchiseId();

		cancelExperienceExpirySms(experienceId, franchiseId);
		cancelExperienceSaleSms(experienceId, franchiseId);
		cancelExperienceSaleWarrantySms(experienceId, franchiseId);

		FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);
		if (franchiseAligoInfo == null) {
			return;
		}

		String saleDateTime = LocalDateTime.now()
				.format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));

		if (detail.getItemDataList() != null
				&& detail.getItemDataList().stream()
				.anyMatch(item -> item.getProductDetailData() != null
						&& Objects.equals(item.getProductDetailData().getCategoryId(), 1))) {
			smsScheduledService.sendSmsBySale(
					detail.getCustomerId(),
					franchiseId,
					experienceId,
					saleDateTime,
					isSkipSend,
					"C2");
		}

		if (detail.getItemDataList() != null) {
			detail.getItemDataList().forEach(item -> {
				Integer warrantyMonths = Optional.ofNullable(item.getProductDetailData())
						.map(ProductDetailData::getWarrantyPeriod)
						.orElse(0);
				if (warrantyMonths >= 3
						&& item.getProductDetailData() != null
						&& Objects.equals(item.getProductDetailData().getCategoryId(), 1)) {
					smsScheduledService.sendSmsBySaleWarranty(
							detail.getCustomerId(),
							franchiseId,
							experienceId,
							saleDateTime,
							warrantyMonths,
							isSkipSend,
							Optional.ofNullable(item.getSerialNumber()).orElse("-"),
							"W2");
				}
			});
		}
	}

	/**
	 * 판매 해제 시: C2/W2 취소 후 종료일−3일 기준으로 E 재예약.
	 */
	private void restoreExperienceExpiryAfterSaleCleared(
			Long experienceId, Long franchiseId, Boolean isSkipSend) {
		cancelExperienceSaleSms(experienceId, franchiseId);
		cancelExperienceSaleWarrantySms(experienceId, franchiseId);
		cancelExperienceExpirySms(experienceId, franchiseId);
		scheduleExperienceExpirySms(experienceId, Boolean.TRUE.equals(isSkipSend));
	}

	private void cancelExperienceSaleSms(Long experienceId, Long franchiseId) {
		List<String> msgIdList = smsUtil.getSmsReserveMessageMsgId("C2", experienceId);
		if (msgIdList != null && !msgIdList.isEmpty()) {
			msgIdList.forEach(msgId -> smsUtil.cancelSmsReserveMessage(msgId, franchiseId));
		}
	}

	private void cancelExperienceSaleWarrantySms(Long experienceId, Long franchiseId) {
		List<String> msgIdList = smsUtil.getSmsReserveMessageMsgId("W2", experienceId);
		if (msgIdList != null && !msgIdList.isEmpty()) {
			msgIdList.forEach(msgId -> smsUtil.cancelSmsReserveMessage(msgId, franchiseId));
		}
	}

	/**
	 * T 기간 만료 안내(E) 예약.
	 * 종료 3일 전 · 등록(created_at) 시각. 판매/취소/회수·현장청음은 스킵.
	 */
	private void scheduleExperienceExpirySms(Long experienceId, boolean isSkipSend) {
		if (experienceId == null) {
			return;
		}
		ExperienceDetailData detail = getExperienceDetail(experienceId);
		if (detail == null
				|| detail.getCustomerId() == null
				|| detail.getFranchiseId() == null
				|| detail.getExperienceEndAt() == null) {
			return;
		}
		if (ExperienceTypeEnum.isCardOnly(detail.getExperienceType())) {
			return;
		}
		// 판매완료·취소·회수면 발송 대상 아님
		if (detail.getSaleAt() != null
				|| detail.getCanceledAt() != null
				|| detail.getRetrieveAt() != null) {
			return;
		}
		FranchiseAligoInfo franchiseAligoInfo =
				franchiseMapper.getFranchiseAligoInfo(detail.getFranchiseId());
		if (franchiseAligoInfo == null) {
			return;
		}

		LocalDate endDate = detail.getExperienceEndAt().toLocalDate();
		// 등록 시각: created_at → receipt_at → now (시:분 기준, 11:00 고정 금지)
		LocalDateTime registeredAt = detail.getCreatedAt() != null
				? detail.getCreatedAt()
				: (detail.getReceiptAt() != null
						? detail.getReceiptAt()
						: LocalDateTime.now(ZoneId.of("Asia/Seoul")));
		String endDateLabel = endDate.format(DateTimeFormatter.ofPattern("yyyy년 MM월 dd일"));
		smsScheduledService.sendSmsByExperienceExpiry(
				detail.getCustomerId(),
				detail.getFranchiseId(),
				experienceId,
				endDate,
				registeredAt,
				endDateLabel,
				isSkipSend);
	}

	private void cancelExperienceExpirySms(Long experienceId, Long franchiseId) {
		String msgId = smsUtil.getSmsReserveMessageMsgIdOne("E", experienceId);
		if (msgId != null) {
			smsUtil.cancelSmsReserveMessage(msgId, franchiseId);
		}
	}

	/**
	 * util method
	 *
	 * @param fileType "ACCEPTANCE" / "IDCOPY"
	 */
	@Transactional
	public void saveExperienceFile(MultipartFile file, Long experienceId, String fileType) {
		if (file != null) {
			String key = UUID.randomUUID().toString();
			String url = getFileUrl("experience", experienceId);
			saveFile(key, file, url);

//			DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy_MM_dd");
//			String now = LocalDate.now().format(formatter);
//			String ext = "." + getFileExtension(file.getOriginalFilename());
//			String orgName = fileType + experienceId + "_" + now + ext;
			String orgName = file.getOriginalFilename();

			Long result2 = experienceMapper.insertExperienceFile(experienceId, url, key, orgName,
					fileType);
			if (result2 != 1) {
				throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_INSERT);
			}
		}
	}

	/**
	 * 체험 기기 회수 완료. 고객 상세의 「T 보청기」는 customer_hearing_aid를 지우는 게 아니라, {@code retrieve_at}을 채워
	 * {@code selectExperienceCustomerHearingAid}의 {@code retrieve_at IS NULL} 조건으로 비노출시키는 설계. T
	 * 취소({@link #refundExperience})는 {@code canceled_at IS NULL} 조건으로 동일하게 비노출한다.
	 */
	@Transactional
	public String retrieveExperience(RetrieveExperienceReq req) {
		Long experienceId = req.getExperienceId();
		ExperienceDetailData experienceDetailData = getExperienceDetail(experienceId);

		Long result = experienceMapper.updateExperienceRetrieveStatus(experienceId,
				LocalDate.now());

		if (result != 1) {
			throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_RETRIEVE);
		}

		// 재고 상태를 판매 가능(1)로 복원 (선결제 제외)
		for (ExperienceDetailItemData item : experienceDetailData.getItemDataList()) {
			if (item.getInventoryId() != null) {
				inventoryService.updateInventorySaleStatus(item.getInventoryId(), 1);
			}
		}

		// 회수 완료 시 T 만료 안내(E) 취소
		cancelExperienceExpirySms(experienceId, experienceDetailData.getFranchiseId());

		return "회수 완료되었습니다.";
	}

	/**
	 * 회수 취소 시 {@code retrieve_at}을 비우므로 T착용 조회에 다시 포함될 수 있음(위 {@link #retrieveExperience} 주석 참고).
	 */
	@Transactional
	public String retrieveCancelExperience(RetrieveExperienceReq req) {
		Long experienceId = req.getExperienceId();
		ExperienceDetailData experienceDetailData = getExperienceDetail(experienceId);

		Long result = experienceMapper.updateExperienceRetrieveStatus(experienceId, null);

		if (result != 1) {
			throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_RETRIEVE_CANCEL);
		}

		// 재고 상태를 카드 상태(판매완료/체험중/체험대기)에 맞게 복원 — 판매완료(sale_at)건을 무조건 7로 돌리면 안 됨
		reapplyInventorySaleStatusForExperience(experienceDetailData);

		// 회수 취소 후 체험 중이면 T 만료 안내(E) 재예약
		scheduleExperienceExpirySms(experienceId, false);

		return "회수 취소되었습니다.";
	}

	@Transactional
	public String deliverExperience(Long experienceId, MultipartFile signature) {
		ExperienceDetailData data = getExperienceDetail(experienceId);
		if (data.getSaleAt() == null) {
			throw new CommonException(ExceptionCode.INVALID_CONDITION);
		}

		String key = UUID.randomUUID().toString();
		String url = getFileUrl("experience", experienceId);
		saveFile(key, signature, url);

		String ext = "." + getFileExtension(signature.getOriginalFilename());
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy_MM_dd");
		String now = LocalDate.now().format(formatter);
		String orgName = "EXPERIENCE_DELIVER_SIGN_" + experienceId + "_" + now + ext;

		Long result = experienceMapper.insertExperienceFile(experienceId, url, key, orgName, "DELIVER");
		if (result != 1) {
			throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE_DELIVER_SIGNATURE);
		}

		Long result2 = experienceMapper.updateExperienceDeliverStatus(experienceId, true,
				LocalDateTime.now());
		if (result2 != 1) {
			throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE_DELIVER_SIGNATURE);
		}

		return "인도 완료되었습니다.";
	}

	@Transactional
	public String deliverCancelExperience(Long experienceId) {
		ExperienceFileData deliverData = experienceMapper.getExperienceDeliverByExperienceId(
				experienceId);
		if (deliverData != null) {
			deleteFile(deliverData.getFileKey(), deliverData.getFileOrgName(), deliverData.getFileUrl());
			Long result = experienceMapper.deleteExperienceDeliver(experienceId);
			if (result != 1) {
				throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE_DELIVER_SIGNATURE_CANCEL);
			}
		}

		Long result2 = experienceMapper.updateExperienceDeliverStatus(experienceId, false, null);
		if (result2 != 1) {
			throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_UPDATE_DELIVER_SIGNATURE_CANCEL);
		}

		return "인도 완료 취소되었습니다.";
	}

	/**
	 * 체험 상세 목록을 판매 상세 목록 형태로 변환. PDF(구매계약서/인도완료증)용. payAmount는 detail의 선수금이 아닌 상위 experience의
	 * 판매금액(saleAmount) 기준으로 설정.
	 */
	private List<SaleDetailItemData> experienceItemDataListToSaleDetailItemDataList(
			List<ExperienceDetailItemData> items, Long saleAmount) {
		List<SaleDetailItemData> list = new ArrayList<>();
		long totalSaleAmount = (saleAmount != null && saleAmount > 0) ? saleAmount : 0L;
		int count = items.size();
		for (int idx = 0; idx < count; idx++) {
			ExperienceDetailItemData src = items.get(idx);
			ProductDetailData pd = src.getProductDetailData();
			Integer warrantyPeriod =
					(pd != null && pd.getWarrantyPeriod() != null) ? pd.getWarrantyPeriod() : 0;
			String productCode = (pd != null && pd.getProductCode() != null) ? pd.getProductCode() : "";
			String manufacturer =
					(pd != null && pd.getManufacturerName() != null) ? pd.getManufacturerName() : "";
			String productCategory =
					(pd != null && pd.getCategoryName() != null) ? pd.getCategoryName() : "";
			// 상위 experience의 판매금액은 첫 행(idx=0)에만 표시, 나머지는 빈칸
			String payAmountStr =
					(idx == 0 && totalSaleAmount > 0) ? String.valueOf(totalSaleAmount) : "";
			SaleDetailItemData item = SaleDetailItemData.builder()
					.saleDetailId(
							src.getExperienceDetailId() != null ? src.getExperienceDetailId().longValue() : 0L)
					.saleId(0L)
					.productId(src.getProductId())
					.productCode(productCode)
					.manufacturer(manufacturer)
					.productCategory(productCategory)
					.productName(src.getProductName())
					.serialNumber(src.getSerialNumber())
					.inventoryId(src.getInventoryId())
					.inventoryStatusIncoming(null)
					.inventoryStatusSale(null)
					.inventoryType(src.getInventoryType())
					.side(src.getSide())
					.payAmount(payAmountStr)
					.warrantyPeriod(warrantyPeriod)
					.color(src.getColor() != null ? src.getColor() : "")
					.productDetailData(src.getProductDetailData())
					.build();

			StringBuilder text = new StringBuilder();
			if (idx != 0) {
				text.append(" / ");
			}
			if (src.getSide() != null && !src.getSide().isEmpty()) {
				text.append(src.getSide());
			}
			if (src.getProductDetailData() != null && src.getProductDetailData().getProductName() != null
					&& !src.getProductDetailData().getProductName().isEmpty()) {
				text.append(": ").append(src.getProductDetailData().getProductName());
			}
			if (src.getProductDetailData() != null
					&& src.getProductDetailData().getHearingAidOutputName() != null
					&& !src.getProductDetailData().getHearingAidOutputName().isEmpty()) {
				text.append("(")
						.append(String.join(",", src.getProductDetailData().getHearingAidOutputName()))
						.append(")");
			}
			if (src.getProductDetailData() != null && src.getProductDetailData().getBattery() != null
					&& !src.getProductDetailData().getBattery().isEmpty()) {
				text.append("-").append(src.getProductDetailData().getBattery());
			}
			item.setFullname(text.toString());
			list.add(item);
		}
		return list;
	}

	@Transactional
	public JasperPrint getExperienceAcceptanceJasperPrint(Long experienceId) {
		try (InputStream jasperStream = new ClassPathResource(
				"reports/experience_acceptance.jrxml").getInputStream()) {
			JasperReport jasperReport = JasperCompileManager.compileReport(jasperStream);

			ExperienceDetailData experienceDetailData = getExperienceDetail(experienceId);
			ExperienceAcceptanceData experienceAcceptanceData =
					experienceDetailData.getExperienceAcceptance();

			if (experienceDetailData == null || experienceAcceptanceData == null) {
				throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_PRINT_ACCEPTANCE);
			}

			// 동의자 서명 파일
			Resource acceptanceSignatureFile = null;
			ExperienceFileData acceptanceSignatureFileData =
					experienceDetailData.getFileList().stream().filter(x -> Objects.equals(x.getFileType(),
							"ACCEPTANCE_SIG")).findFirst().orElse(null);
			if (acceptanceSignatureFileData != null) {
				acceptanceSignatureFile = commonFileService.getResource("experience",
						acceptanceSignatureFileData.getFileKey());
			}

			BufferedImage acceptanceSignature = null;
			if (acceptanceSignatureFile != null) {
				try (InputStream is = acceptanceSignatureFile.getInputStream()) {
					acceptanceSignature = ImageIO.read(is);
				} catch (Exception e) {
				}
			}

			// 법정대리인 서명 파일
			Resource acceptanceAgentSignatureFile = null;
			ExperienceFileData acceptanceAgentSignatureFileData =
					experienceDetailData.getFileList().stream().filter(x -> Objects.equals(x.getFileType(),
							"ACCEPTANCE_AGENT_SIG")).findFirst().orElse(null);
			if (acceptanceAgentSignatureFileData != null) {
				acceptanceAgentSignatureFile = commonFileService.getResource("experience",
						acceptanceAgentSignatureFileData.getFileKey());
			}

			BufferedImage acceptanceAgentSignature = null;
			if (acceptanceAgentSignatureFile != null) {
				try (InputStream is = acceptanceAgentSignatureFile.getInputStream()) {
					acceptanceAgentSignature = ImageIO.read(is);
				} catch (Exception e) {
				}
			}

			// 가맹점 정보
			Integer franchiseId = Math.toIntExact(experienceDetailData.getFranchiseId());
			Franchise franchise =
					franchiseService.getFranchiseDetail(franchiseId);

			// 가맹점 직인
			ChargeRes managerUser = customerService.getFranchiseOwner(franchiseId);
			Resource franchiseSignatureFile = null;
			if (franchise.getFranchiseCode() != null && "hh".equalsIgnoreCase(
					franchise.getFranchiseCode())) {
				franchiseSignatureFile = new ClassPathResource("reports/ceo_stamp.png");
			} else if (managerUser != null) {
				UserFile managerSignFile =
						userService.downloadUserSignFile((long) managerUser.getUserId());
				if (managerSignFile != null) {
					franchiseSignatureFile = commonFileService.getResource("user",
							managerSignFile.getFileKey());
				}
			}

			BufferedImage franchiseSignature = null;
			if (franchiseSignatureFile != null) {
				try (InputStream is = franchiseSignatureFile.getInputStream()) {
					franchiseSignature = ImageIO.read(is);
				} catch (Exception e) {
				}
			}

			// 체크 표시
			Resource checkSignFile = new ClassPathResource("reports/check.png");
			BufferedImage checkSign = null;
			try (InputStream is = checkSignFile.getInputStream()) {
				checkSign = ImageIO.read(is);
			} catch (Exception e) {
			}

			// 가맹점명
			String franchiseName = franchise.getDocumentCenterName();

			// 총 대금
			long itemPayAmountTotal = experienceDetailData.getItemDataList().stream()
					.mapToLong(i -> i.getPayAmount() != null ? i.getPayAmount() : 0L)
					.sum();

			// 총 보증금
			long price = experienceDetailData.getPrice();

			// 총 미납금
			long unpaidAmountTotal = itemPayAmountTotal - price;

			// 일자 포맷팅
			DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy년 M월 d일");
			String birth = experienceAcceptanceData.getBirth() != null
					? experienceAcceptanceData.getBirth().format(formatter)
					: null;
			String experienceStartAt = experienceAcceptanceData.getExperienceStartAt() != null
					? experienceAcceptanceData.getExperienceStartAt().format(formatter)
					: null;
			String experienceEndAt = experienceAcceptanceData.getExperienceEndAt() != null
					? experienceAcceptanceData.getExperienceEndAt().format(formatter)
					: null;
			String writtenAt = experienceAcceptanceData.getWrittenAt() != null
					? experienceAcceptanceData.getWrittenAt().format(formatter)
					: null;

			Map<String, Object> parameters = new HashMap<>();

			parameters.put("checkSign", checkSign);

			parameters.put("acceptanceSignature", acceptanceSignature);
			parameters.put("acceptanceAgentSignature", acceptanceAgentSignature);
			parameters.put("franchiseSignature", franchiseSignature);
			parameters.put("franchiseName", franchiseName);

			parameters.put("itemPayAmountTotal", itemPayAmountTotal);
			parameters.put("price", price);
			parameters.put("unpaidAmountTotal", unpaidAmountTotal);

			parameters.put("name", experienceAcceptanceData.getName());
			parameters.put("gender", experienceAcceptanceData.getGender());
			parameters.put("birth", birth);
			parameters.put("userTel", experienceAcceptanceData.getUserTel());
			parameters.put("address", experienceAcceptanceData.getAddress());
			parameters.put("familyTel", experienceAcceptanceData.getFamilyTel());
			parameters.put("familyType", experienceAcceptanceData.getFamilyType());
			parameters.put("experienceStartAt", experienceStartAt);
			parameters.put("experienceEndAt", experienceEndAt);
			parameters.put("hearingAidModelLeft", experienceAcceptanceData.getHearingAidModelLeft());
			parameters.put("hearingAidModelLeftSerial",
					experienceAcceptanceData.getHearingAidModelLeftSerial());
			parameters.put("hearingAidModelRight", experienceAcceptanceData.getHearingAidModelRight());
			parameters.put("hearingAidModelRightSerial",
					experienceAcceptanceData.getHearingAidModelRightSerial());
			parameters.put("acceptFlag", experienceAcceptanceData.getAcceptFlag());
			parameters.put("agentName", experienceAcceptanceData.getAgentName());
			parameters.put("agentTel", experienceAcceptanceData.getAgentTel());
			parameters.put("agentType", experienceAcceptanceData.getAgentType());
//			parameters.put("createdAt", experienceAcceptanceData.getCreatedAt());
//			parameters.put("updatedAt", experienceAcceptanceData.getUpdatedAt());
			parameters.put("consenter", experienceAcceptanceData.getConsenter());
			parameters.put("writtenAt", writtenAt);

			parameters.put("acceptanceType", "customer");
			JasperPrint customerAcceptance = JasperFillManager.fillReport(jasperReport, parameters,
					new JREmptyDataSource());

			parameters.put("acceptanceType", "franchise");
			JasperPrint franchiseAcceptance = JasperFillManager.fillReport(jasperReport, parameters,
					new JREmptyDataSource());

			customerAcceptance.getPages().addAll(franchiseAcceptance.getPages());

			return customerAcceptance;
		} catch (CommonException e) {
			throw e;
		} catch (Exception e2) {
			throw new RuntimeException(e2);
		}
	}

	@Transactional
	public JasperPrint getExperienceContractJasperPrint(User paramUser, Long experienceId,
			boolean isPreview) {
		try {
			ExperienceDetailData data = getExperienceDetail(experienceId);
			if (data.getSaleAt() == null) {
				throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_PRINT_DELIVER);
			}

			List<ExperienceDetailItemData> itemDataList = data.getItemDataList() != null
					? data.getItemDataList() : new ArrayList<>();
			Long saleAmount = data.getSaleAmount() != null ? data.getSaleAmount() : 0L;
			List<SaleDetailItemData> saleItemList = experienceItemDataListToSaleDetailItemDataList(
					itemDataList, saleAmount);

			ExperienceFileData deliverData = experienceMapper.getExperienceDeliverByExperienceId(
					experienceId);
			Resource signature = null;
			if (deliverData != null) {
				signature = commonFileService.getResource("experience", deliverData.getFileKey());
			}

			Franchise franchise = franchiseService.getFranchiseDetail(data.getFranchiseId().intValue());
			CustomerRes customer = customerService.getCustomerDetail(data.getCustomerId());

			String reportPath = resolveHearingAidContractReportPath(franchise.getFranchiseCode());
			try (InputStream jasperStream = new ClassPathResource(reportPath).getInputStream()) {
				JasperReport jasperReport = JasperCompileManager.compileReport(jasperStream);
				ChargeRes franchiseOwner = customerService.getFranchiseOwner(
						data.getFranchiseId().intValue());
				// 판매자 서명: 직영점(hh)이면 ceo_stamp, 아니면 대표 계정 서명
				Resource franchiseOwnerSignature = null;
				if (franchise.getFranchiseCode() != null && "hh".equalsIgnoreCase(
						franchise.getFranchiseCode())) {
					franchiseOwnerSignature = new ClassPathResource("reports/ceo_stamp.png");
				} else if (paramUser != null && data.getFranchiseId() != null) {
					Long signUserId = userService.resolveSignUserIdForFranchise(paramUser,
							data.getFranchiseId());
					if (signUserId != null) {
						UserFile franchiseOwnerSignFile = userMapper.selectUserFilesByType(signUserId, "1");
						if (franchiseOwnerSignFile != null) {
							franchiseOwnerSignature = commonFileService.getResource("user",
									franchiseOwnerSignFile.getFileKey());
						}
					}
				}

				Map<String, Object> parameters = new HashMap<>();
				BufferedImage logoImage = ImageIO.read(
						Objects.requireNonNull(getClass().getResourceAsStream("/reports/logo/logo.png")));
				parameters.put("logoImage", logoImage);

				BufferedImage signatureImage = null;
				if (!isPreview && signature != null) {
					try (InputStream is = signature.getInputStream()) {
						signatureImage = ImageIO.read(is);
					} catch (Exception e) {
					}
				}
				parameters.put("customerSignature", signatureImage);

				BufferedImage franchiseOwnerSignatureImage = null;
				if (!isPreview && franchiseOwnerSignature != null) {
					try (InputStream is = franchiseOwnerSignature.getInputStream()) {
						franchiseOwnerSignatureImage = ImageIO.read(is);
					} catch (Exception e) {
					}
				}
				parameters.put("franchiseSignature", franchiseOwnerSignatureImage);

				DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
				parameters.put("deliveredDate",
						data.getDeliveredAt() != null ? data.getDeliveredAt().format(formatter) : null);

				parameters.put("customerName", customer.getCustomerInfo().getName());
				parameters.put("customerBirth",
						customer.getCustomerInfo().getBirth() != null ? customer.getCustomerInfo().getBirth()
																														.toString() : "");
				if (customer.getCustomerAddressList() == null || customer.getCustomerAddressList()
						.isEmpty()) {
					parameters.put("customerAddress", "");
				} else {
					CustomerAddress addr = customer.getCustomerAddressList().stream()
							.filter(x -> Boolean.TRUE.equals(x.getDefaultFlag()))
							.findFirst()
							.orElse(customer.getCustomerAddressList().get(0));
					parameters.put("customerAddress", addr.getAddress());
				}

				parameters.put("franchiseName", franchise.getDocumentCenterName());
				parameters.put("franchiseRegNo", franchise.getRegistrationNumber());
				parameters.put("franchiseOwner", franchiseOwner != null ? franchiseOwner.getName() : "");
				parameters.put("franchiseAddress",
						franchise.getAddress1() + (
								franchise.getAddress2() != null && !franchise.getAddress2().isEmpty()
										? " " + franchise.getAddress2() : ""));
				String str = franchise.getFranchiseTel();
				List<String> franchiseNumberList =
						str != null ? Arrays.asList(str.split("\\|")) : new ArrayList<>();
				String franchiseNumber = franchiseNumberList.isEmpty() ? ""
						: franchiseNumberList.get(franchiseNumberList.size() - 1);
				parameters.put("franchiseTel", formatPhoneNumber(franchiseNumber));
				parameters.put("itemList", new JRBeanCollectionDataSource(saleItemList));

				if (isDirectOwnedCenter(franchise.getFranchiseCode())) {
					User loginUser = userMapper.findById(paramUser.getUserId());
					parameters.put("managerName",
							Objects.nonNull(loginUser) ? loginUser.getName() : "");
					parameters.put("managerTel",
							Objects.nonNull(loginUser) && loginUser.getMobilePhone() != null
									? formatPhoneNumber(loginUser.getMobilePhone()) : "");
				}

				return JasperFillManager.fillReport(jasperReport, parameters, new JREmptyDataSource());
			}
		} catch (CommonException e) {
			throw e;
		} catch (Exception e2) {
			throw new RuntimeException(e2);
		}
	}

	@Transactional
	public JasperPrint getExperienceDeliverJasperPrint(User paramUser, Long experienceId,
			boolean isPreview) {
		try (InputStream jasperStream = new ClassPathResource(
				"reports/sale_deliver.jrxml").getInputStream()) {
			JasperReport jasperReport = JasperCompileManager.compileReport(jasperStream);

			ExperienceDetailData data = getExperienceDetail(experienceId);
			if (data.getSaleAt() == null) {
				throw new CommonException(ExceptionCode.EXPERIENCE_FAILED_PRINT_DELIVER);
			}
			if (!isPreview && !Boolean.TRUE.equals(data.getIsDelivered())) {
				throw new CommonException(
						ExceptionCode.EXPERIENCE_FAILED_PRINT_DELIVER_BY_CHANGE_DELIVER_STATUS);
			}

			Long saleAmount = data.getSaleAmount() != null ? data.getSaleAmount() : 0L;
			List<SaleDetailItemData> itemDataList = experienceItemDataListToSaleDetailItemDataList(
					data.getItemDataList() != null ? data.getItemDataList() : new ArrayList<>(), saleAmount);
			List<PaymentItemData> payItemDataList = data.getPaymentItemInfo() != null
					? data.getPaymentItemInfo() : new ArrayList<>();

			ExperienceFileData deliverData = experienceMapper.getExperienceDeliverByExperienceId(
					experienceId);
			Resource signature = null;
			if (deliverData != null) {
				signature = commonFileService.getResource("experience", deliverData.getFileKey());
			}

			Franchise franchise = franchiseService.getFranchiseDetail(data.getFranchiseId().intValue());
			User outgoingManagerUser = userMapper.findById(paramUser.getUserId());
			Resource outgoingManagerSignature = null;
			if (outgoingManagerUser != null) {
				UserFile outgoingManagerSignFile = userService.downloadUserSignFile(
						Long.valueOf(outgoingManagerUser.getUserId()));
				if (outgoingManagerSignFile != null) {
					outgoingManagerSignature = commonFileService.getResource("user",
							outgoingManagerSignFile.getFileKey());
				}
			}
			ChargeRes managerUser = customerService.getFranchiseOwner(data.getFranchiseId().intValue());
			// 총괄담당자 서명: 직영점(hh)이면 ceo_stamp, 아니면 대표 계정 서명
			Resource managerSignature = null;
			if (franchise.getFranchiseCode() != null && "hh".equalsIgnoreCase(
					franchise.getFranchiseCode())) {
				managerSignature = new ClassPathResource("reports/ceo_stamp.png");
			} else if (paramUser != null && data.getFranchiseId() != null) {
				Long signUserId = userService.resolveSignUserIdForFranchise(paramUser,
						data.getFranchiseId());
				if (signUserId != null) {
					UserFile managerSignFile = userMapper.selectUserFilesByType(signUserId, "1");
					if (managerSignFile != null) {
						managerSignature = commonFileService.getResource("user", managerSignFile.getFileKey());
					}
				}
			}

			Long cashPayAmount = payItemDataList.stream()
					.filter(item -> item.getPaymentType() != null && item.getPaymentType() == 2
							&& !item.isPayStatus())
					.map(PaymentItemData::getPayAmount)
					.filter(Objects::nonNull)
					.mapToLong(Long::longValue)
					.sum();
			Long cardPayAmount = payItemDataList.stream()
					.filter(item -> item.getPaymentType() != null && item.getPaymentType() == 1
							&& !item.isPayStatus())
					.map(PaymentItemData::getPayAmount)
					.filter(Objects::nonNull)
					.mapToLong(Long::longValue)
					.sum();
			Long totalAmount = cashPayAmount + cardPayAmount;
			AtomicReference<Long> noTaxAmount = new AtomicReference<>(0L);
			AtomicReference<Long> taxAmount = new AtomicReference<>(0L);
			payItemDataList.stream().filter(x -> !x.isPayStatus()).forEach(x -> {
				if (x.getPaidAmountNoTax() != null) {
					noTaxAmount.updateAndGet(v -> v + x.getPaidAmountNoTax().longValue());
				}
				if (x.getPaidAmountTax() != null) {
					taxAmount.updateAndGet(v -> v + x.getPaidAmountTax().longValue());
				}
			});
			Long supplyAmount = noTaxAmount.get() + Math.round(taxAmount.get() / 1.1);
			Long vatAmount = taxAmount.get() - Math.round(taxAmount.get() / 1.1);

			Map<String, Object> parameters = new HashMap<>();
			BufferedImage logoImage = ImageIO.read(
					Objects.requireNonNull(getClass().getResourceAsStream("/reports/logo/logo.png")));
			parameters.put("logoImage", logoImage);
			parameters.put("outgoingManagerName",
					outgoingManagerUser != null ? outgoingManagerUser.getName() : "");
			BufferedImage outgoingManagerSignatureImage = null;
			if (!isPreview && outgoingManagerSignature != null) {
				try (InputStream is = outgoingManagerSignature.getInputStream()) {
					outgoingManagerSignatureImage = ImageIO.read(is);
				} catch (Exception e) {
				}
			}
			parameters.put("outgoingManagerSignature", outgoingManagerSignatureImage);
			parameters.put("managerName", managerUser != null ? managerUser.getName() : "");
			BufferedImage managerSignatureImage = null;
			if (!isPreview && managerSignature != null) {
				try (InputStream is = managerSignature.getInputStream()) {
					managerSignatureImage = ImageIO.read(is);
				} catch (Exception e) {
				}
			}
			parameters.put("managerSignature", managerSignatureImage);
			BufferedImage signatureImage = null;
			if (!isPreview && signature != null) {
				try (InputStream is = signature.getInputStream()) {
					signatureImage = ImageIO.read(is);
				} catch (Exception e) {
				}
			}
			parameters.put("signature", signatureImage);

			parameters.put("totalAmount", totalAmount);
			parameters.put("supplyAmount", supplyAmount);
			parameters.put("vatAmount", vatAmount);
			Long paidAmount = payItemDataList.stream().filter(x -> !x.isPayStatus())
					.map(PaymentItemData::getPayAmount).filter(Objects::nonNull).mapToLong(Long::longValue)
					.sum();
			parameters.put("paidAmount", paidAmount);
			parameters.put("saleAmount", saleAmount);
			parameters.put("cashPayAmount", cashPayAmount);
			parameters.put("cardPayAmount", cardPayAmount);
			parameters.put("itemDataList", new JRBeanCollectionDataSource(itemDataList));
			parameters.put("customerName", data.getCustomerName());
			parameters.put("franchisePhone", franchise.getPhone());
			parameters.put("franchiseAddress",
					franchise.getAddress1() + (
							franchise.getAddress2() != null && !franchise.getAddress2().isEmpty()
									? " " + franchise.getAddress2() : ""));
			parameters.put("registrationNumber", franchise.getRegistrationNumber());
			parameters.put("franchiseName", franchise.getDocumentCenterName());
			DateTimeFormatter formatter = DateTimeFormatter.ofPattern("발행일 yyyy년 MM월 dd일");
			parameters.put("deliveredDate",
					data.getDeliveredAt() != null ? data.getDeliveredAt().format(formatter) : null);

			return JasperFillManager.fillReport(jasperReport, parameters, new JREmptyDataSource());
		} catch (CommonException e) {
			throw e;
		} catch (Exception e2) {
			throw new RuntimeException(e2);
		}
	}

	public ResponseEntity<List<byte[]>> previewExperienceContractPrint(User user, Long experienceId) {
		try {
			JasperPrint jasperPrint = getExperienceContractJasperPrint(user, experienceId, true);
			return buildContractPreviewResponse(jasperPrint);
		} catch (JRException | java.io.IOException e) {
			throw new RuntimeException(e);
		} catch (CommonException e2) {
			throw e2;
		}
	}

	public ResponseEntity<byte[]> downloadExperienceContractPrint(User user, Long experienceId) {
		try {
			JasperPrint jasperPrint = getExperienceContractJasperPrint(user, experienceId, false);
			ByteArrayOutputStream baos = new ByteArrayOutputStream();
			JRPdfExporter exporter = new JRPdfExporter();
			exporter.setExporterInput(new SimpleExporterInput(jasperPrint));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(baos));
			exporter.exportReport();
			byte[] pdfBytes = baos.toByteArray();
			pdfPrintJourneyHook.afterExperienceContractPdfPrinted(experienceId);
			String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
			String filename = URLEncoder.encode("판매계약서_" + currentDate + ".pdf", StandardCharsets.UTF_8)
					.replaceAll("\\+", "%20");
			return ResponseEntity.ok()
					.header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename*=UTF-8''" + filename)
					.contentType(MediaType.APPLICATION_PDF)
					.body(pdfBytes);
		} catch (JRException e) {
			throw new RuntimeException(e);
		} catch (CommonException e2) {
			throw e2;
		}
	}

	public ResponseEntity<List<byte[]>> previewExperienceDeliverPrint(User user, Long experienceId) {
		try {
			JasperPrint jasperPrint = getExperienceDeliverJasperPrint(user, experienceId, true);
			return buildDeliverPreviewResponse(jasperPrint);
		} catch (JRException | java.io.IOException e) {
			throw new RuntimeException(e);
		} catch (CommonException e2) {
			throw e2;
		}
	}

	public ResponseEntity<byte[]> downloadExperienceDeliverPrint(User user, Long experienceId) {
		try {
			JasperPrint jasperPrint = getExperienceDeliverJasperPrint(user, experienceId, false);
			ByteArrayOutputStream baos = new ByteArrayOutputStream();
			JRPdfExporter exporter = new JRPdfExporter();
			exporter.setExporterInput(new SimpleExporterInput(jasperPrint));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(baos));
			exporter.exportReport();
			byte[] pdfBytes = baos.toByteArray();
			pdfPrintJourneyHook.afterExperienceDeliverPdfPrinted(experienceId);
			String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
			String filename = URLEncoder.encode("인도완료증_" + currentDate + ".pdf", StandardCharsets.UTF_8)
					.replaceAll("\\+", "%20");
			return ResponseEntity.ok()
					.header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename*=UTF-8''" + filename)
					.contentType(MediaType.APPLICATION_PDF)
					.body(pdfBytes);
		} catch (JRException e) {
			throw new RuntimeException(e);
		} catch (CommonException e2) {
			throw e2;
		}
	}

	public ResponseEntity<List<byte[]>> previewExperienceAcceptancePrint(Long experienceId) {
		try {
			JasperPrint jasperPrint = getExperienceAcceptanceJasperPrint(experienceId);
			return buildAcceptancePreviewResponse(jasperPrint);
		} catch (JRException | java.io.IOException e) {
			throw new RuntimeException(e);
		} catch (CommonException e2) {
			throw e2;
		}
	}

	public ResponseEntity<byte[]> downloadExperienceAcceptance(Long experienceId) {
		try {
			JasperPrint jasperPrint = getExperienceAcceptanceJasperPrint(experienceId);
			ByteArrayOutputStream baos = new ByteArrayOutputStream();
			JRPdfExporter exporter = new JRPdfExporter();
			exporter.setExporterInput(new SimpleExporterInput(jasperPrint));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(baos));
			exporter.exportReport();
			byte[] pdfBytes = baos.toByteArray();
			String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
			String filename = URLEncoder.encode("T_동의정보_" + currentDate + ".pdf", StandardCharsets.UTF_8)
					.replaceAll("\\+", "%20");
			return ResponseEntity.ok()
					.header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename*=UTF-8''" + filename)
					.contentType(MediaType.APPLICATION_PDF)
					.body(pdfBytes);
		} catch (JRException e) {
			throw new RuntimeException(e);
		} catch (CommonException e2) {
			throw e2;
		}
	}

	private ResponseEntity<List<byte[]>> buildContractPreviewResponse(JasperPrint jasperPrint)
			throws JRException, java.io.IOException {
		List<byte[]> imageBytesList = new ArrayList<>();
		for (int pageIndex = 0; pageIndex < jasperPrint.getPages().size(); pageIndex++) {
			int width = jasperPrint.getPageWidth() * 2;
			int height = jasperPrint.getPageHeight() * 2;
			BufferedImage image = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
			Graphics2D g2 = image.createGraphics();
			g2.setColor(java.awt.Color.WHITE);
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
			ByteArrayOutputStream baos = new ByteArrayOutputStream();
			javax.imageio.ImageIO.write(image, "png", baos);
			imageBytesList.add(baos.toByteArray());
		}
		String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
		String filename = URLEncoder.encode("판매계약서_" + currentDate + ".pdf", StandardCharsets.UTF_8)
				.replaceAll("\\+", "%20");
		return ResponseEntity.ok()
				.header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename*=UTF-8''" + filename)
				.body(imageBytesList);
	}

	private ResponseEntity<List<byte[]>> buildDeliverPreviewResponse(JasperPrint jasperPrint)
			throws JRException, java.io.IOException {
		List<byte[]> imageBytesList = new ArrayList<>();
		for (int pageIndex = 0; pageIndex < jasperPrint.getPages().size(); pageIndex++) {
			int width = jasperPrint.getPageWidth() * 2;
			int height = jasperPrint.getPageHeight() * 2;
			BufferedImage image = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
			Graphics2D g2 = image.createGraphics();
			g2.setColor(java.awt.Color.WHITE);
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
			ByteArrayOutputStream baos = new ByteArrayOutputStream();
			javax.imageio.ImageIO.write(image, "png", baos);
			imageBytesList.add(baos.toByteArray());
		}
		String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
		String filename = URLEncoder.encode("인도완료증_" + currentDate + ".pdf", StandardCharsets.UTF_8)
				.replaceAll("\\+", "%20");
		return ResponseEntity.ok()
				.header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename*=UTF-8''" + filename)
				.body(imageBytesList);
	}

	private ResponseEntity<List<byte[]>> buildAcceptancePreviewResponse(JasperPrint jasperPrint)
			throws JRException, java.io.IOException {
		List<byte[]> imageBytesList = new ArrayList<>();
		for (int pageIndex = 0; pageIndex < jasperPrint.getPages().size(); pageIndex++) {
			int width = jasperPrint.getPageWidth() * 2;
			int height = jasperPrint.getPageHeight() * 2;
			BufferedImage image = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
			Graphics2D g2 = image.createGraphics();
			g2.setColor(java.awt.Color.WHITE);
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
			ByteArrayOutputStream baos = new ByteArrayOutputStream();
			javax.imageio.ImageIO.write(image, "png", baos);
			imageBytesList.add(baos.toByteArray());
		}
		String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
		String filename = URLEncoder.encode("T_동의정보_" + currentDate + ".pdf", StandardCharsets.UTF_8)
				.replaceAll("\\+", "%20");
		return ResponseEntity.ok()
				.header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename*=UTF-8''" + filename)
				.body(imageBytesList);
	}

	/** 체험 선결제(재고 미할당) 품목 목록 */
	@Transactional(readOnly = true)
	public GetExperiencePresaleListRes getExperiencePresaleList(User user, Integer franchiseId,
			String customerName, String productName, List<Long> excludeExperienceDetailIds,
			Integer page, Integer size) {

		if (!UserFranchiseAccess.canAccessFranchise(user, franchiseId)) {
			throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
		}

		Franchise franchise = franchiseMapper.getFranchiseDetail(franchiseId);
		if (franchise == null) {
			throw new CommonException(ExceptionCode.NO_FRANCHISE_DATA);
		}

		Integer offset = (page - 1) * size;
		List<ExperiencePresaleItemData> presaleList = experienceMapper.getExperiencePresaleList(
				franchiseId, customerName, productName, excludeExperienceDetailIds, size, offset);

		presaleList.forEach(presaleItem -> {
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

			Long calculatedPrice = FranchisePriceStrategy
					.fromCode(franchise.getFranchiseCode())
					.calculate(franchise, productView);
			long tierPrice = Objects.requireNonNullElse(calculatedPrice, 0L);

			long finalPrice = PromotionPriceApplicator.resolveProductPrice(
					franchise.getFranchiseCode(),
					presaleItem.getIsPromotion(),
					presaleItem.getPromotionPrice(),
					presaleItem.getPromotionStartDate(),
					presaleItem.getPromotionEndDate(),
					tierPrice,
					LocalDate.now());

			presaleItem.setProductPrice(finalPrice);
		});

		Integer totalCount = experienceMapper.getExperiencePresaleCount(
				franchiseId, customerName, productName, excludeExperienceDetailIds);

		return GetExperiencePresaleListRes.builder()
				.data(presaleList)
				.total(totalCount)
				.page(page)
				.size(size)
				.build();
	}

	/** 체험카드 상태에 맞는 inventory_status_sale (6=체험대기, 7=체험중, 3=판매완료) */
	private int resolveExperienceInventorySaleStatus(ExperienceDetailData experience) {
		if (experience.getSaleAt() != null) {
			return 3;
		}
		if (experience.getPaidAt() != null) {
			return 7;
		}
		return 6;
	}

	/** 체험 품목 inventory_status_sale을 카드 상태에 맞게 재적용 */
	private void reapplyInventorySaleStatusForExperience(ExperienceDetailData experience) {
		if (experience.getItemDataList() == null) {
			return;
		}
		int status = resolveExperienceInventorySaleStatus(experience);
		for (ExperienceDetailItemData item : experience.getItemDataList()) {
			if (item.getInventoryId() != null) {
				inventoryService.updateInventorySaleStatus(item.getInventoryId(), status);
			}
		}
	}
}
