package com.hanahearing.tradestatement.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.taxinvoice.dto.RegistTaxInvoiceReq;
import com.hanahearing.tradestatement.dto.SearchTradeStatementReq;
import com.hanahearing.tradestatement.dto.SearchTradeStatementRes;
import com.hanahearing.tradestatement.dto.TradeStatementDetailRes;
import com.hanahearing.tradestatement.service.TradeStatementService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import lombok.RequiredArgsConstructor;
import net.sf.jasperreports.engine.JRException;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/tradestatment")
@Tag(name = "거래 명세서 조회", description = "거래명세서 API")
public class TradeStatementController {

	private final TradeStatementService tradeStatementService;


	@GetMapping
	@Operation(summary = "거래명세서 검색", description = "")
	public ResponseEntity<SearchTradeStatementRes> getTradeStatementList(
			@AuthenticationPrincipal User user,
			@ParameterObject SearchTradeStatementReq req) {
		return DefaultRes.build(tradeStatementService.getTradeStatementList(req));
	}

	@GetMapping("/{tradeStatementId}")
	@Operation(summary = "거래명세서 상세 조회", description = "")
	public ResponseEntity<TradeStatementDetailRes> getStatement(@AuthenticationPrincipal User user,
			@PathVariable(value = "tradeStatementId") Long tradeStatementId) {
		return DefaultRes.build(tradeStatementService.getTradeStatementDetail(tradeStatementId));
	}

	@GetMapping("/{tradeStatementId}/taxReq")
	@Operation(summary = "거래명세서 세금 req", description = "")
	public ResponseEntity<List<RegistTaxInvoiceReq>> getStatementTaxReq(
			@AuthenticationPrincipal User user,
			@PathVariable(value = "tradeStatementId") Long tradeStatementId) {
		return DefaultRes.build(tradeStatementService.getTradeStatementTaxReq(tradeStatementId));
	}

	@PostMapping("/{tradeStatementId}/IssueTaxInvoice")
	@Operation(summary = "거래명세서 세금 발행", description = "")
	public ResponseEntity<?> issueTaxInvoice(@AuthenticationPrincipal User user,
			@PathVariable(value = "tradeStatementId") Long tradeStatementId) {

		tradeStatementService.issueTaxInvoiceTradeStatement(tradeStatementId);

		return DefaultRes.buildSaveMsg();
	}

	@PostMapping("/{tradeStatementId}/IssueTaxInvoiceCancel")
	@Operation(summary = "거래명세서 세금 발행 취소", description = "")
	public ResponseEntity<?> issueTaxInvoiceCancel(@AuthenticationPrincipal User user,
			@PathVariable(value = "tradeStatementId") Long tradeStatementId) {

		tradeStatementService.issueTaxInvoiceTradeStatementCancel(tradeStatementId);

		return DefaultRes.build(null, "취소되었습니다.");
	}

	@GetMapping("/{tradeStatementId}/preview")
	@Operation(summary = "거래명세서 상세 조회(상세보기(미리보기))", description = "")
	public ResponseEntity<List<byte[]>> previewTradeStatement(@AuthenticationPrincipal User user,
			@PathVariable(value = "tradeStatementId") Long tradeStatementId)
			throws JRException {
		return tradeStatementService.previewTransactionStatement(tradeStatementId);
	}

	@GetMapping("/{tradeStatementId}/excel")
	@Operation(summary = "거래명세서 EXCEL 다운", description = "")
	public ResponseEntity<byte[]> downloadTransactionStatementExcel(
			@AuthenticationPrincipal User user,
			@PathVariable(value = "tradeStatementId") Long tradeStatementId) {
		return tradeStatementService.downloadTransactionStatementExcel(tradeStatementId);
	}

	@GetMapping("/{tradeStatementId}/pdf")
	@Operation(summary = "거래명세서 PDF 다운", description = "")
	public ResponseEntity<byte[]> downloadTransactionStatementPdf(@AuthenticationPrincipal User user,
			@PathVariable(value = "tradeStatementId") Long tradeStatementId) {
		return tradeStatementService.downloadTransactionStatementPdf(tradeStatementId);
	}


}
