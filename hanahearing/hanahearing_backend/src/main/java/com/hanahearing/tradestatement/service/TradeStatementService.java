package com.hanahearing.tradestatement.service;


import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.common.utils.TaxCalc;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.TradeStatement;
import com.hanahearing.domain.TradeStatementLine;
import com.hanahearing.domain.TransactionStatementBasic;
import com.hanahearing.exception.BarobillException;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.hqinvoice.mapper.HqInvoiceMapper;
import com.hanahearing.taxinvoice.dto.RegistTaxInvoiceReq;
import com.hanahearing.taxinvoice.service.TaxInvoiceService;
import com.hanahearing.tradestatement.dto.SearchTradeStatementReq;
import com.hanahearing.tradestatement.dto.SearchTradeStatementRes;
import com.hanahearing.tradestatement.dto.Totals;
import com.hanahearing.tradestatement.dto.TradeStatementDetailRes;
import com.hanahearing.tradestatement.dto.TradeStatementListData;
import com.hanahearing.tradestatement.mapper.TradeStatementMapper;
import java.awt.Color;
import java.awt.Graphics2D;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.TemporalAdjusters;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import javax.imageio.ImageIO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperCompileManager;
import net.sf.jasperreports.engine.JasperExportManager;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.JasperReport;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.export.JRGraphics2DExporter;
import net.sf.jasperreports.engine.export.ooxml.JRXlsxExporter;
import net.sf.jasperreports.export.SimpleExporterInput;
import net.sf.jasperreports.export.SimpleGraphics2DExporterOutput;
import net.sf.jasperreports.export.SimpleGraphics2DReportConfiguration;
import net.sf.jasperreports.export.SimpleOutputStreamExporterOutput;
import net.sf.jasperreports.export.SimpleXlsxReportConfiguration;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Slf4j
@RequiredArgsConstructor
public class TradeStatementService {

	private final TradeStatementMapper tradeStatementMapper;
	private final FranchiseMapper franchiseMapper;
	private final TaxInvoiceService taxInvoiceService;
	private final HqInvoiceMapper hqInvoiceMapper;

	private static final Map<String, String> TRADE_STATEMENT_LIST_SORT = Map.of(
			"statementMonth", "ts.statement_month",
			"issueDate", "ts.reg_at",
			"tradeStatementId", "ts.trade_statement_id",
			"centerName", ListSortUtils.text("f.center_name"),
			"issuedFlag", "ts.issued_flag",
			// title = TO_CHAR(statement_month, 'MM') 기반 alias — statement_month 순서와 동일
			"title", "ts.statement_month");

	private void applyTradeStatementListOrderBy(SearchTradeStatementReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				TRADE_STATEMENT_LIST_SORT,
				"ts.statement_month DESC, ts.trade_statement_id DESC"));
	}

	public SearchTradeStatementRes getTradeStatementList(SearchTradeStatementReq req) {
		applyTradeStatementListOrderBy(req);

		List<TradeStatementListData> list = tradeStatementMapper.getTradeStatementList(req);

		int totalCount = tradeStatementMapper.getTradeStatementListCount(req);

		SearchTradeStatementRes result = new SearchTradeStatementRes();

		result.setList(list);
		result.setTotalCount(totalCount);

		return result;

	}


	public TradeStatementDetailRes getTradeStatementDetail(Long tradeStatementId) {

		TradeStatement tradeStatement =
				tradeStatementMapper.getTradeStatementDataById(tradeStatementId);
		Franchise franchise = franchiseMapper.getFranchiseDetail(
				Math.toIntExact(tradeStatement.getFranchiseId()));
		TransactionStatementBasic transactionStatementBasic = tradeStatementMapper.getTransactionStatementBasicInfo();

		List<TradeStatementLine> itemList =
				tradeStatementMapper.findLinesByStatementId(tradeStatementId);

		itemList.forEach(item -> {
			Integer royalty = (
					Optional.ofNullable(item.getHearingAidRoyalty()).orElse(0) * item.getQuantity() / 11
							* 10);
			Integer royaltyTax = BigDecimal.valueOf(royalty)
					.multiply(BigDecimal.valueOf(0.1))
					.setScale(0, RoundingMode.DOWN) // 1의 자리 미만 버림
					.intValue();

			item.setHearingAidRoyaltySum(royalty);
			item.setTaxAmount(item.getTaxAmount() + royaltyTax);

			item.setUnitPrice(
					item.getUnitPrice() + (item.getQuantity() != 0 ? royalty / item.getQuantity() : 0) + (
							item.getQuantity() != 0 ? royaltyTax / item.getQuantity() : 0));
		});

		Integer royaltyTotal =
				itemList.stream().mapToInt(TradeStatementLine::getHearingAidRoyaltySum).sum();
		tradeStatement.setRoyaltyTotal(royaltyTotal);

		Long taxTotal =
				itemList.stream().mapToLong(TradeStatementLine::getTaxAmount).sum();
		tradeStatement.setTaxTotal(taxTotal);

		return TradeStatementDetailRes.fromData(tradeStatement, franchise, transactionStatementBasic,
				itemList);
	}

	public List<RegistTaxInvoiceReq> getTradeStatementTaxReq(Long tradeStatementId) {

		TradeStatementDetailRes data =
				getTradeStatementDetail(tradeStatementId);

		return taxInvoiceService.convertTradeStatementToRegistTaxInvoiceReqs(data);

	}


	@Transactional
	public void issueTaxInvoiceTradeStatement(Long tradeStatementId) {

		TradeStatementDetailRes data = getTradeStatementDetail(tradeStatementId);

		List<RegistTaxInvoiceReq> taxInvoiceReqList =
				taxInvoiceService.convertTradeStatementToRegistTaxInvoiceReqs(data);

		for (RegistTaxInvoiceReq req : taxInvoiceReqList) {
			try {
				taxInvoiceService.registAndIssueTaxInvoice(req);
			} catch (Exception e) {
				log.error("바로빌 API 호출 실패", e);
				int extractedCode = extractErrorCodeFromException(e);
				throw new BarobillException(extractedCode);
			}
		}

		// ↓ 여기까지 오면 모두 성공
		List<Long> invoiceIds = Optional.ofNullable(data.getItemDataList())
				.orElseGet(Collections::emptyList)
				.stream()
				.filter(l -> "2".equals(l.getSourceType())) // INVOICE
				.map(TradeStatementLine::getSourceId)
				.filter(Objects::nonNull)
				.distinct()
				.collect(Collectors.toList());

		if (!invoiceIds.isEmpty()) {
			hqInvoiceMapper.batchMarkIssued(invoiceIds, LocalDateTime.now());
		}

		tradeStatementMapper.issuedTradeStatement(tradeStatementId);
	}

	@Transactional
	public void issueTaxInvoiceTradeStatementCancel(Long tradeStatementId) {
		Integer result = tradeStatementMapper.issueTaxInvoiceTradeStatementCancel(tradeStatementId);

		if (result != 1) {
			throw new CommonException(ExceptionCode.HQ_TAX_INVOICE_CANCEL_FAILED);
		}

		TradeStatementDetailRes data = getTradeStatementDetail(tradeStatementId);
		List<Long> invoiceIds = Optional.ofNullable(data.getItemDataList())
				.orElseGet(Collections::emptyList)
				.stream()
				.filter(l -> "2".equals(l.getSourceType())) // INVOICE
				.map(TradeStatementLine::getSourceId)
				.filter(Objects::nonNull)
				.distinct()
				.collect(Collectors.toList());

		if (!invoiceIds.isEmpty()) {
			hqInvoiceMapper.batchCancelMarkIssued(invoiceIds);
		}
	}

	private LocalDate monthOf(LocalDate date) {
		return date.with(TemporalAdjusters.firstDayOfMonth());
	}

	@Transactional
	public TradeStatement ensureHeaderLocked(Long franchiseId, LocalDate anyDateInMonth) {
		LocalDate month = monthOf(anyDateInMonth);
		TradeStatement header = tradeStatementMapper.selectByFranchiseAndMonth(franchiseId, month);
		if (header == null) {
			TradeStatement create = new TradeStatement();
			create.setFranchiseId(franchiseId);
			create.setStatementMonth(month);
			create.setIssuedFlag("N");
			int inserted = tradeStatementMapper.insertHeader(create);
			if (inserted != 1) {
				header = tradeStatementMapper.selectByFranchiseAndMonth(franchiseId, month);
			} else {
				header = create;
			}
		}
		return tradeStatementMapper.getTradeStatementDataById(header.getTradeStatementId());
	}

	@Transactional
	public void rebuildTotals(Long tradeStatementId) {
		Totals t = tradeStatementMapper.sumByStatementId(tradeStatementId);
		tradeStatementMapper.updateHeaderTotals(tradeStatementId, t.getTotalQuantity(),
				t.getSupplyTotal(), t.getTaxTotal(), t.getAmountTotal());
	}

	/**
	 * 신규 (+)
	 */
	@Transactional
	public Long addNewOccurrenceLine(Long franchiseId, LocalDate occurredAt,
			String sourceTypeCode, Long sourceId, Long sourceItemId,
			String description, String taxTypeCode,
			int quantity, long unitPrice, Integer hearingAidRoyalty) {
		TradeStatement header = ensureHeaderLocked(franchiseId, occurredAt);

		if ("Y".equals(header.getIssuedFlag())) {
//			throw new CommonException(ExceptionCode.ALREADY_ISSUED_MONTH);
		}

		long amount = Math.multiplyExact(unitPrice, quantity);
		long supply = TaxCalc.supplyOf(amount, taxTypeCode);
		long tax = amount - supply;

		TradeStatementLine plus = new TradeStatementLine();
		plus.setTradeStatementId(header.getTradeStatementId());
		plus.setLineDate(occurredAt);
		plus.setSourceType(sourceTypeCode); // "1"/"2"
		plus.setSourceId(sourceId);
		plus.setSourceItemId(sourceItemId);
		plus.setDescription(description);
		plus.setTaxType(taxTypeCode);
		plus.setQuantity(quantity);
		plus.setUnitPrice(unitPrice);
		plus.setSupplyAmount(supply);
		plus.setTaxAmount(tax);
		plus.setAmount(amount + (hearingAidRoyalty * quantity));
		plus.setAdjustReason(null);
		plus.setAdjustRefMonth(null);
		plus.setHearingAidRoyalty(hearingAidRoyalty);

		tradeStatementMapper.insertLine(plus);
		rebuildTotals(header.getTradeStatementId());
		return plus.getTradeStatementLineId();
	}

	/**
	 * 취소: “취소 발생 월”에 -원본
	 */
	@Transactional
	public Long addCancelAdjustment(Long franchiseId, LocalDate cancelAt,
			LocalDate originalOccurredAt,
			String sourceTypeCode, Long sourceId, Long sourceItemId,
			String taxTypeCode, int originalQty, long originalUnitPrice,
			Integer originalHearingAidRoyalty, String... descriptionOverride) {

		TradeStatement currentHeader = ensureHeaderLocked(franchiseId, cancelAt);

		if ("Y".equals(currentHeader.getIssuedFlag())) {
//			throw new CommonException(ExceptionCode.ALREADY_ISSUED_MONTH);
		}

		long originalAmount = Math.multiplyExact(originalUnitPrice, originalQty);
		long originalSupply = TaxCalc.supplyOf(originalAmount, taxTypeCode);
		long originalTax = originalAmount - originalSupply;

		TradeStatementLine minus = new TradeStatementLine();
		minus.setTradeStatementId(currentHeader.getTradeStatementId());
		minus.setLineDate(cancelAt);
		minus.setSourceType(sourceTypeCode);
		minus.setSourceId(sourceId);
		minus.setSourceItemId(sourceItemId);

		String description;

		if (descriptionOverride != null
				&& descriptionOverride.length > 0
				&& descriptionOverride[0] != null
				&& !descriptionOverride[0].isBlank()) {

			description = descriptionOverride[0];
		} else {
			description = "취소 조정";
		}
		minus.setDescription(description);

		minus.setTaxType(taxTypeCode);
		minus.setQuantity(-originalQty);
		minus.setUnitPrice(originalUnitPrice);
		minus.setSupplyAmount(-originalSupply);
		minus.setTaxAmount(-originalTax);
		minus.setAmount(-(originalAmount + (originalHearingAidRoyalty * originalQty)));
		minus.setAdjustReason("취소 조정");
		minus.setAdjustRefMonth(monthOf(originalOccurredAt));
		minus.setHearingAidRoyalty(originalHearingAidRoyalty);

		tradeStatementMapper.insertLine(minus);
		rebuildTotals(currentHeader.getTradeStatementId());
		return minus.getTradeStatementLineId();
	}

	/**
	 * 수정: “수정 발생 월”에 -원본 +신규
	 */
	@Transactional
	public void addReplaceAdjustment(Long franchiseId,
			LocalDate originalOccurredAt,
			LocalDate modifiedAt,
			String sourceTypeCode, Long sourceId,
			// 원본
			String oldTaxType, int oldQty, long oldUnitPrice,
			// 신규
			String newTaxType, int newQty, long newUnitPrice,
			Integer hearingAidRoyalty, String newDescription) {

		TradeStatement header = ensureHeaderLocked(franchiseId, modifiedAt);

		if ("Y".equals(header.getIssuedFlag())) {
//			throw new CommonException(ExceptionCode.ALREADY_ISSUED_MONTH);
		}

		LocalDate refMonth = monthOf(originalOccurredAt);

		// 1) -원본
		long oldAmount = Math.multiplyExact(oldUnitPrice, oldQty);
		long oldSupply = TaxCalc.supplyOf(oldAmount, oldTaxType);
		long oldTax = oldAmount - oldSupply;

		TradeStatementLine minus = new TradeStatementLine();
		minus.setTradeStatementId(header.getTradeStatementId());
		minus.setLineDate(modifiedAt);
		minus.setSourceType(sourceTypeCode);
		minus.setSourceId(sourceId);
		minus.setDescription("청구 수정");
		minus.setTaxType(oldTaxType);
		minus.setQuantity(oldQty);
		minus.setUnitPrice(oldUnitPrice);
		minus.setSupplyAmount(-oldSupply);
		minus.setTaxAmount(-oldTax);
		minus.setAmount(-(oldAmount + (hearingAidRoyalty * oldQty)));
		minus.setAdjustReason("청구 수정 수량 감소");
		minus.setAdjustRefMonth(refMonth);
		minus.setHearingAidRoyalty(-hearingAidRoyalty);

		tradeStatementMapper.insertLine(minus);

		// 2) +신규
		long newAmount = Math.multiplyExact(newUnitPrice, newQty);
		long newSupply = TaxCalc.supplyOf(newAmount, newTaxType);
		long newTax = newAmount - newSupply;

		TradeStatementLine plus = new TradeStatementLine();
		plus.setTradeStatementId(header.getTradeStatementId());
		plus.setLineDate(modifiedAt);
		plus.setSourceType(sourceTypeCode);
		plus.setSourceId(sourceId);
		plus.setDescription(newDescription != null ? newDescription : "청구 수정");
		plus.setTaxType(newTaxType);
		plus.setQuantity(newQty);
		plus.setUnitPrice(newUnitPrice);
		plus.setSupplyAmount(newSupply);
		plus.setTaxAmount(newTax);
		plus.setAmount(newAmount + (hearingAidRoyalty * newQty));
		plus.setAdjustReason("청구 수정 수량 증가");
		plus.setAdjustRefMonth(refMonth);
		plus.setHearingAidRoyalty(hearingAidRoyalty);

		tradeStatementMapper.insertLine(plus);

		rebuildTotals(header.getTradeStatementId());
	}

	/**
	 * 발행
	 */
	@Transactional
	public void issueMonth(Long franchiseId, LocalDate anyDateInMonth) {
		TradeStatement header = ensureHeaderLocked(franchiseId, anyDateInMonth);
		if ("Y".equals(header.getIssuedFlag())) {
			throw new CommonException(ExceptionCode.EXIST_TRADE_STATEMENT);
		}
		tradeStatementMapper.markIssued(header.getTradeStatementId());
	}

	/**
	 * [미발행(N)] 같은 월에서 원본 라인을 "직접 수정"
	 */
	@Transactional
	public void updateOriginalLineWhenUnissued(Long franchiseId,
			LocalDate originalAt,
			LocalDate occurredAtSameMonth,
			String sourceTypeCode, Long sourceId, Long sourceItemId,
			String taxTypeCode, int quantity, long unitPrice, int hearingAidRoyalty,
			String description /*옵션*/,
			Long afterTradeStatementId // 260407 수정
	) {

		// 원본 월 헤더는 미발행이어야 함(외부에서 검증하되, 여기서도 가드 가능)
		TradeStatement header = ensureHeaderLocked(franchiseId, occurredAtSameMonth);
		if ("Y".equals(header.getIssuedFlag())) {
			throw new CommonException(ExceptionCode.EXIST_TRADE_STATEMENT);
		}

		long amount = Math.multiplyExact(unitPrice, quantity);
		long supply = TaxCalc.supplyOf(amount, taxTypeCode);
		long tax = amount - supply;

		TradeStatementLine upd = new TradeStatementLine();
		upd.setLineDate(occurredAtSameMonth);
		upd.setSourceType(sourceTypeCode);
		upd.setSourceId(sourceId);
		upd.setSourceItemId(sourceItemId);
		upd.setTaxType(taxTypeCode);
		upd.setQuantity(quantity);
		upd.setUnitPrice(unitPrice);
		upd.setSupplyAmount(supply);
		upd.setTaxAmount(tax);
		upd.setAmount(amount + (quantity * hearingAidRoyalty));
		upd.setAdjustReason(null);
		upd.setAdjustRefMonth(null);
		upd.setDescription(description);
		upd.setHearingAidRoyalty(hearingAidRoyalty);
		upd.setOriginalAt(originalAt);
		upd.setTradeStatementId(afterTradeStatementId); // 260407 수정

		int cnt = tradeStatementMapper.updateLineBySource(upd);
		if (cnt == 0) {
			throw new CommonException(ExceptionCode.NOT_FOUND_TRADE_STATEMENT);
		}

		// 합계 재계산(원본 헤더)
		rebuildTotals(header.getTradeStatementId());
		rebuildTotals(afterTradeStatementId); // 260407 수정
	}

	/**
	 * [미발행(N)] 같은 월에서 원본 라인을 "삭제"
	 */
	@Transactional
	public void deleteOriginalLineWhenUnissued(Long franchiseId,
			LocalDate originalOccurredAt,
			String sourceTypeCode, Long sourceId, Long sourceItemId) {

		TradeStatement header = ensureHeaderLocked(franchiseId, originalOccurredAt);
		if ("Y".equals(header.getIssuedFlag())) {
			throw new CommonException(ExceptionCode.EXIST_TRADE_STATEMENT);
		}

		int cnt = tradeStatementMapper.deleteLineBySource(sourceTypeCode, sourceId, sourceItemId);
		if (cnt == 0) {
			throw new CommonException(ExceptionCode.NOT_FOUND_TRADE_STATEMENT);
		}

		rebuildTotals(header.getTradeStatementId());
	}

	/**
	 * [미발행(N)] 월/가맹점 변경: 원본 라인을 "타겟 헤더로 이동" + 값 갱신 - ex) 2025-08 → 2025-09 로 변경 (둘 다 미발행이어야 안전)
	 */
	@Transactional
	public void moveOriginalLineWhenUnissued(Long oldFranchiseId, LocalDate originalOccurredAt,
			Long newFranchiseId, LocalDate newOccurredAt,
			String sourceTypeCode, Long sourceId,
			String taxTypeCode, int quantity, long unitPrice, int hearingAidRoyalty,
			String description /*옵션*/) {

		// 1) 원본 헤더(미발행) 잠금 확인
		TradeStatement oldHeader = ensureHeaderLocked(oldFranchiseId, originalOccurredAt);
		if ("Y".equals(oldHeader.getIssuedFlag())) {
			throw new CommonException(ExceptionCode.EXIST_TRADE_STATEMENT);
		}

		// 2) 타겟 헤더 보장(없으면 생성) + 잠금
		TradeStatement newHeader = ensureHeaderLocked(newFranchiseId, newOccurredAt);
		if ("Y".equals(newHeader.getIssuedFlag())) {
			// 보통 발생하지 않도록 UX에서 막지만 가드
			throw new CommonException(ExceptionCode.EXIST_TRADE_STATEMENT);
		}

		long amount = Math.multiplyExact(unitPrice, quantity);
		long supply = TaxCalc.supplyOf(amount, taxTypeCode);
		long tax = amount - supply;

		TradeStatementLine move = new TradeStatementLine();
		move.setTradeStatementId(newHeader.getTradeStatementId());  // 타겟 헤더로 재할당
		move.setLineDate(newOccurredAt);
		move.setSourceType(sourceTypeCode);
		move.setSourceId(sourceId);
		move.setTaxType(taxTypeCode);
		move.setQuantity(quantity);
		move.setUnitPrice(unitPrice);
		move.setSupplyAmount(supply);
		move.setTaxAmount(tax);
		move.setAmount(amount + (hearingAidRoyalty * quantity));
		move.setAdjustReason(null);
		move.setAdjustRefMonth(null);
		move.setDescription(description);
		move.setHearingAidRoyalty(hearingAidRoyalty);

		int cnt = tradeStatementMapper.reassignLineToHeader(move);
		if (cnt == 0) {
			throw new CommonException(ExceptionCode.NOT_FOUND_HQ_INVOICE);
		}

		// 3) 합계 재계산: 원본/타겟 둘 다
		rebuildTotals(oldHeader.getTradeStatementId());
		rebuildTotals(newHeader.getTradeStatementId());
	}

	public LocalDate nextUnissuedMonth(Long franchiseId, LocalDate fromDate) {
		LocalDate month = fromDate.withDayOfMonth(1);
		// 최대 24개월 범위 탐색 (안전장치)
		for (int i = 0; i < 24; i++) {
			TradeStatement h = ensureHeaderLocked(franchiseId, month);
			if (!"Y".equals(h.getIssuedFlag())) {
				return month;
			}
			month = month.plusMonths(1);
		}
		throw new CommonException(ExceptionCode.CANNOT_FOUND_UNISSUED_MONTH);
	}

	@Transactional
	public ResponseEntity<List<byte[]>> previewTransactionStatement(
			Long tradeStatementId) {
		try {
			JasperPrint jasperPrint = getStatementJasperPrint(tradeStatementId, true);

			List<byte[]> imageBytesList = new ArrayList<>();

			for (int pageIndex = 0; pageIndex < jasperPrint.getPages().size(); pageIndex++) {
				int width = jasperPrint.getPageWidth() * 2;
				int height = (jasperPrint.getPageHeight() * 2);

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
				}
			}

			String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
			String filename = URLEncoder.encode("거래명세서_" + currentDate + ".pdf", StandardCharsets.UTF_8)
					.replaceAll("\\+", "%20");

			String contentDisposition = "inline; filename*=UTF-8''" + filename;

			return ResponseEntity.ok()
					.header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition)
					.body(imageBytesList);
		} catch (IOException | JRException e) {
			throw new RuntimeException(e);
		}
	}

	@Transactional
	public ResponseEntity<byte[]> downloadTransactionStatementExcel(
			Long tradeStatementId) {
		try {

			String title =
					tradeStatementMapper.getTradeStatementTitleById(tradeStatementId);

			JasperPrint jasperPrint = getStatementJasperPrint(tradeStatementId, false);

			ByteArrayOutputStream baos = new ByteArrayOutputStream();

			JRXlsxExporter exporter = new JRXlsxExporter();
			exporter.setExporterInput(new SimpleExporterInput(jasperPrint));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(baos));

			SimpleXlsxReportConfiguration configuration = new SimpleXlsxReportConfiguration();
			configuration.setOnePagePerSheet(false);
			configuration.setDetectCellType(true);
			configuration.setCollapseRowSpan(false);
			configuration.setIgnoreGraphics(false); // 필요시 true로 설정
			exporter.setConfiguration(configuration);

			exporter.exportReport();

			byte[] excelBytes = baos.toByteArray();

			String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
			String filename = URLEncoder.encode(title + ".xlsx", StandardCharsets.UTF_8)
					.replaceAll("\\+", "%20");

			String contentDisposition = "inline; filename*=UTF-8''" + filename;

			return ResponseEntity.ok()
					.header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition)
					.contentType(MediaType.parseMediaType(
							"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
					.body(excelBytes);
		} catch (JRException e) {
			throw new RuntimeException(e);
		}
	}

	@Transactional
	public ResponseEntity<byte[]> downloadTransactionStatementPdf(Long tradeStatementId) {
		try {
			JasperPrint jasperPrint = getStatementJasperPrint(tradeStatementId, true);

			String title =
					tradeStatementMapper.getTradeStatementTitleById(tradeStatementId);

			// PDF 변환
			ByteArrayOutputStream baos = new ByteArrayOutputStream();
			JasperExportManager.exportReportToPdfStream(jasperPrint, baos);

			byte[] pdfBytes = baos.toByteArray();

			String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
			String filename = URLEncoder.encode(title + ".pdf", StandardCharsets.UTF_8)
					.replaceAll("\\+", "%20");

			String contentDisposition = "inline; filename*=UTF-8''" + filename;

			return ResponseEntity.ok()
					.header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition)
					.contentType(MediaType.APPLICATION_PDF)
					.body(pdfBytes);

		} catch (JRException e) {
			throw new RuntimeException(e);
		}
	}

	@Transactional
	public JasperPrint getStatementJasperPrint(Long tradeStatementId, Boolean isMargin) {
		try (InputStream jasperStream = new ClassPathResource(
				isMargin
						? "reports/transaction_statement_2_margin.jrxml"
						: "reports/transaction_statement_2_no_margin.jrxml").getInputStream()) {
			JasperReport jasperReport = JasperCompileManager.compileReport(jasperStream);
			TradeStatementDetailRes data =
					getTradeStatementDetail(tradeStatementId);
			Franchise hq = franchiseMapper.getFranchiseDetail(9999);

			// ✅ 순번 세팅
			List<TradeStatementLine> lines = data.getItemDataList();
			for (int i = 0; i < lines.size(); i++) {
				lines.get(i).setNo(i); // 1번부터 시작
			}

			Map<String, Object> parameters = new HashMap<>();

			parameters.put("transactionStatementPartDataList",
					new JRBeanCollectionDataSource(data.getItemDataList()));
			parameters.put("documentSerialNo", data.getDocumentSerialNo());
			parameters.put("franchiseName", data.getFranchiseName());
			parameters.put("currentDateTime", data.getCurrentDateTime());
			parameters.put("currentDateTimeString", data.getCurrentDateTimeString());
			parameters.put("businessNumber", hq.getRegistrationNumber());
			parameters.put("companyName", data.getCompanyName());
			parameters.put("representativeName", data.getRepresentativeName());
			parameters.put("companyAddress", data.getCompanyAddress());
			parameters.put("businessType", data.getBusinessType());
			parameters.put("businessItem", data.getBusinessItem());
			parameters.put("managerName", data.getManagerName());
			parameters.put("connectNo", data.getConnectNo());
			parameters.put("totalAmountKrString", data.getTotalAmountKrString());
			parameters.put("totalAmountString", data.getTotalAmountString());
			parameters.put("supplyTotalPriceSum", data.getSupplyTotal());
			parameters.put("taxTotalPriceSum", data.getTaxTotal());
			parameters.put("royaltyTotal", data.getRoyaltyTotal());
			parameters.put("remark", data.getRemark());
			parameters.put("centerName", data.getDocumentCenterName());
			parameters.put("endDate", data.getEndDate());
			parameters.put("endDateString", data.getEndDateString());

			return JasperFillManager.fillReport(jasperReport, parameters,
					new JREmptyDataSource());
		} catch (IOException | JRException e) {
			throw new RuntimeException(e);
		}
	}

	private int extractErrorCodeFromException(Exception e) {
		String msg = e.getMessage();
		if (msg == null) {
			return -99999;
		}

		Pattern pattern = Pattern.compile("-\\d+");
		Matcher matcher = pattern.matcher(msg);
		if (matcher.find()) {
			return Integer.parseInt(matcher.group());
		}
		return -99999;
	}

}
