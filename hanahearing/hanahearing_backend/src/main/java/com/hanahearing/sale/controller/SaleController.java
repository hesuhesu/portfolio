package com.hanahearing.sale.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.common.utils.RequestContext;
import com.hanahearing.domain.User;
import com.hanahearing.sale.dto.request.CancelSalePaymentReq;
import com.hanahearing.sale.dto.request.DeliverCancelSaleReq;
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
import com.hanahearing.sale.service.SaleService;
import com.hanahearing.van.service.VanPaymentFailLogService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/sale")
@Tag(name = "판매 컨트롤러", description = "")
public class SaleController {

	private final SaleService saleService;
	private final VanPaymentFailLogService vanPaymentFailLogService;

	@GetMapping
	@Operation(summary = "판매 목록 조회")
	public ResponseEntity<GetSaleListRes> getSaleList(GetSaleListReq req) {
		return DefaultRes.build(saleService.getSaleList(req));
	}

	@GetMapping("/status/price")
	@Operation(summary = "상태별 합계금액")
	public ResponseEntity<List<GetSaleTotalPricePerStatusRes>> getSaleTotalPricePerStatus(
			GetSaleListReq req) {
		return DefaultRes.build(saleService.getSaleTotalPricePerStatus(req));
	}

	@GetMapping("/presale/list")
	@Operation(summary = "선결제상품 목록 조회", description = "재고 미할당 상태의 판매 목록")
	public ResponseEntity<GetPresaleListRes> getPresaleList(
			@AuthenticationPrincipal User user,
			@RequestParam Integer franchiseId,
			@RequestParam(required = false) String customerName,
			@RequestParam(required = false) String productName,
			@RequestParam(required = false) List<Long> excludeSaleDetailIds,
			@RequestParam(defaultValue = "1") Integer page,
			@RequestParam(defaultValue = "10") Integer size
	) {
		GetPresaleListRes result = saleService.getPresaleList(
				user, franchiseId, customerName, productName, excludeSaleDetailIds, page, size
		);
		return ResponseEntity.ok(result);
	}

	@GetMapping("/{saleId}")
	@Operation(summary = "판매 상세 조회", description = "쿼리 experienceId가 있으면 체험 건을 동일 응답 형식(GetSaleDetailRes)으로 조회합니다.")
	public ResponseEntity<GetSaleDetailRes> getSaleDetail(
			@PathVariable("saleId") Long saleId,
			@RequestParam(name = "experienceId", required = false) Long experienceId) {
		return DefaultRes.build(saleService.getSaleDetail(saleId, experienceId));
	}

	@PostMapping
	@Operation(summary = "판매 등록")
	public ResponseEntity<Long> insertSaleDetail(@AuthenticationPrincipal User user,
			@Valid @RequestBody InsertSaleReq req) {
		Long response = saleService.insertSaleDetail(user, req);
		return DefaultRes.buildCreateExtraMsg(response, RequestContext.get("extraMsg"));
	}

	@PostMapping("/requestMobilePaymentCheck")
	@Operation(summary = "모바일 결제 내역 중복 등록 방지용 조회")
	public ResponseEntity<Boolean> requestMobilePaymentCheck(@RequestBody
	RequestMobileSalePaymentCheckReq requestMobileSalePaymentCheckReq) {
		return DefaultRes.build(
				saleService.requestMobilePaymentCheck(requestMobileSalePaymentCheckReq));
	}

	@PostMapping("/requestPayment")
	@Operation(summary = "판매 결제 요청")
	public ResponseEntity requestSalePayment(
			@AuthenticationPrincipal User user,
			@Valid @RequestBody RequestSalePaymentReq req) {
		if (Objects.isNull(user)) {
			req.setRegisteredBy(Math.toIntExact(req.getUserId()));
		} else {
			req.setRegisteredBy(user.getUserId());
		}

		try {
			// 결제 완료 시 C/W SMS soft-fail 안내가 RequestContext에 실릴 수 있음
			String msg = saleService.requestSalePayment(req);
			return DefaultRes.build(null, DefaultRes.withExtraMsg(msg, RequestContext.get("extraMsg")));
		} catch (RuntimeException e) {
			vanPaymentFailLogService.logSaleBePersist(req, req.getSaleId(), e);
			throw e;
		}
	}

	@PostMapping("/cancelPayment")
	@Operation(summary = "판매 결제 개별 취소")
	public ResponseEntity cancelSalePayment(@AuthenticationPrincipal User user,
			@Valid @RequestBody CancelSalePaymentReq req) {
		req.setUserId(user.getUserId());

		return DefaultRes.build(null,
				saleService.cancelSalePayment(req));
	}

	@PostMapping("/refund")
	@Operation(summary = "판매 취소", description = """
			- 결제 완료 건이 없는 상태에서만 판매 취소가 가능함(단말기에서 일괄 취소가 불가능하고, 순차적으로 처리하려고 시도해도 무결성 보장 못함)
			- 판매 취소된 건은 상세보기 버튼만 표시
			- 판매 취소 시 인도 완료 해제됨
			""")
	public ResponseEntity refundSale(@AuthenticationPrincipal User user,
			@Valid @RequestBody RefundSaleReq req) {
		return DefaultRes.build(null, saleService.refundSale(user, req));
	}

	@PostMapping("/deliver")
	@Operation(summary = "판매 인도완료")
	public ResponseEntity deliverSale(
			@RequestParam(name = "saleId") Long saleId,
			@RequestParam(name = "deliverSignature") MultipartFile signature
	) {
		return DefaultRes.build(null, saleService.deliverSale(saleId, signature));
	}

	@PostMapping("/deliverCancel")
	@Operation(summary = "판매 인도 취소")
	public ResponseEntity deliverCancelSale(@Valid @RequestBody DeliverCancelSaleReq req) {
		return DefaultRes.build(null, saleService.deliverCancelSale(req.getSaleId()));
	}

	@PutMapping
	@Operation(summary = "판매 정보 수정")
	public ResponseEntity<Long> updateSaleDetail(@Valid @RequestBody UpdateSaleReq req) {
		Long response = saleService.updateSaleDetail(req);
		return DefaultRes.buildUpdateExtraMsg(response, RequestContext.get("extraMsg"));
	}

	@GetMapping("/printDeliver")
	@Operation(summary = "판매 인도완료증 출력")
	public ResponseEntity<byte[]> printSaleDeliver(@AuthenticationPrincipal User user,
			@RequestParam(value = "saleId") Long saleId) {
		return saleService.downloadSaleDeliverPrint(user, saleId);
	}

	@GetMapping("/previewDeliverPrint")
	@Operation(summary = "판매 인도완료증 미리보기")
	public ResponseEntity<List<byte[]>> previewSaleDeliverPrint(@AuthenticationPrincipal User user,
			@RequestParam(value = "saleId") Long saleId) {
		return saleService.previewSaleDeliverPrint(user, saleId);
	}

	@GetMapping("/printContract")
	@Operation(summary = "판매 판매계약서 출력")
	public ResponseEntity<byte[]> printSaleContract(@AuthenticationPrincipal User user,
			@RequestParam(value = "saleId") Long saleId) {
		return saleService.downloadSaleContractPrint(user, saleId);
	}

	@GetMapping("/previewContractPrint")
	@Operation(summary = "판매 판매계약서 미리보기")
	public ResponseEntity<List<byte[]>> previewSaleContractPrint(@AuthenticationPrincipal User user,
			@RequestParam(value = "saleId") Long saleId) {
		return saleService.previewSaleContractPrint(user, saleId);
	}

	@GetMapping("/excel-download")
	@Operation(summary = "판매 목록 조회 엑셀 다운로드")
	@PreAuthorize("@authValidator.validateFranchisePrintAuthority(#user, #req.franchiseId, \"EXCEL\")")
	public ResponseEntity<byte[]> excelDownload(@ParameterObject GetSaleListReq req,
			@AuthenticationPrincipal User user) {
		try {
			byte[] excel = saleService.excelDownload(req);
			String fileName = com.hanahearing.common.utils.ExcelUtils.generateExcelFileName("판매목록");
			return com.hanahearing.common.utils.ExcelUtils.createExcelResponse(excel, fileName);
		} catch (java.io.IOException e) {
			throw new RuntimeException("엑셀 생성 실패", e);
		}
	}

	@PutMapping("/payDate")
	@Operation(summary = "판매 결제일시 수정")
	public ResponseEntity updateSalePaymentPayDate(
			@RequestBody @Valid UpdateSalePaymentPayDateReq req) {
		saleService.updateSalePaymentPayDate(req);

		return DefaultRes.buildUpdateMsg();
	}

}
