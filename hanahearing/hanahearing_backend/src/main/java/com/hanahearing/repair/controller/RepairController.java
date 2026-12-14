package com.hanahearing.repair.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.repair.dto.request.CancelRepairPaymentReq;
import com.hanahearing.repair.dto.request.DeliverCancelRepairReq;
import com.hanahearing.repair.dto.request.GetRepairListReq;
import com.hanahearing.repair.dto.request.InsertRepairReq;
import com.hanahearing.repair.dto.request.ReceiptCancelRepairReq;
import com.hanahearing.repair.dto.request.RefundRepairReq;
import com.hanahearing.repair.dto.request.RequestRepairPaymentReq;
import com.hanahearing.repair.dto.request.UpdateRepairReq;
import com.hanahearing.repair.dto.response.GetRepairDetailRes;
import com.hanahearing.repair.dto.response.GetRepairListRes;
import com.hanahearing.repair.service.RepairService;
import com.hanahearing.van.service.VanPaymentFailLogService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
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
@RequestMapping("/api/repair")
@Tag(name = "수리 컨트롤러", description = "")
public class RepairController {

	private final RepairService repairService;
	private final VanPaymentFailLogService vanPaymentFailLogService;

	@GetMapping
	@Operation(summary = "수리 목록 조회")
	public ResponseEntity<GetRepairListRes> getRepairList(GetRepairListReq req) {
		return DefaultRes.build(repairService.getRepairList(req));
	}

	@GetMapping("/{repairId}")
	@Operation(summary = "수리 상세 조회")
	public ResponseEntity<GetRepairDetailRes> getRepairDetail(
			@PathVariable("repairId") Long repairId) {
		return DefaultRes.build(repairService.getRepairDetail(repairId));
	}

	@PostMapping
	@Operation(summary = "수리 등록")
	public ResponseEntity<Long> insertRepair(@AuthenticationPrincipal User user, @Valid @RequestBody
	InsertRepairReq req) {
		return DefaultRes.buildCreateMsg(repairService.insertRepair(user, req));
	}

	@PutMapping
	@Operation(summary = "수리 수정", description = "결제 완료 안된 건에서만 수정 버튼 표시")
	public ResponseEntity<Long> updateRepair(@Valid @RequestBody UpdateRepairReq req) {
		return DefaultRes.buildUpdateMsg(repairService.updateRepair(req));
	}

	@PostMapping("/requestPayment")
	@Operation(summary = "수리 결제 요청", description = "결제 완료 안된 건에서만 결제하기 버튼 표시")
	public ResponseEntity requestRepairPayment(
			@AuthenticationPrincipal User user,
			@Valid @RequestBody RequestRepairPaymentReq req) {
		req.setRegisteredBy(user.getUserId());

		try {
			return DefaultRes.build(null, repairService.requestRepairPayment(req));
		} catch (RuntimeException e) {
			vanPaymentFailLogService.logRepairBePersist(req, req.getRepairId(), e);
			throw e;
		}
	}

	@PostMapping("/cancelPayment")
	@Operation(summary = "수리 결제 개별 취소")
	public ResponseEntity cancelRepairPayment(@AuthenticationPrincipal User user,
											  @Valid @RequestBody CancelRepairPaymentReq req) {
		return DefaultRes.build(null, repairService.cancelRepairPayment(user, req));
	}

	@PostMapping("/refund")
	@Operation(summary = "수리 취소", description = """
			- 결제 완료 건이 없는 상태에서만 수리 취소가 가능함(단말기에서 일괄 취소가 불가능하고, 순차적으로 처리하려고 시도해도 무결성 보장 못함)
			- 무상 수리 취소 시 미취소 결제 건이 있으면 결제 취소를 선처리 후 수리 취소함
			- 수리 취소된 건은 상세보기 버튼만 표시
			- 수리 취소 시 인도 완료, 수리 접수 해제됨
			""")
	public ResponseEntity refundRepair(@AuthenticationPrincipal User user,
			@Valid @RequestBody RefundRepairReq req) {
		return DefaultRes.build(null, repairService.refundRepair(user, req));
	}

	@PostMapping("/receipt")
	@Operation(summary = "수리 접수완료", description = "1. 수리 ID 및 서명 파일을 FormData로 전달\n"
			+ "2. 결제 완료된 건에서만 수리접수 버튼 표시")
	public ResponseEntity receiptRepair(
			@RequestParam(name = "repairId") Long repairId,
			@RequestParam(name = "receiptSignature") MultipartFile signature
	) {
		return DefaultRes.build(null, repairService.receiptRepair(repairId, signature));
	}

	@PostMapping("/receiptCancel")
	@Operation(summary = "수리 접수 취소", description = "수리접수 완료 건에서만 접수취소 버튼 표시")
	public ResponseEntity receiptCancelRepair(@Valid @RequestBody ReceiptCancelRepairReq req) {
		return DefaultRes.build(null, repairService.receiptCancelRepair(req.getRepairId()));
	}

	@GetMapping("/printReceipt")
	@Operation(summary = "수리 접수증 출력", description = "수리접수 완료 건에서만 출력 버튼 표시")
	public ResponseEntity<byte[]> printRepairReceipt(@AuthenticationPrincipal User user,
			@RequestParam(value = "repairId") Long repairId) {
		return repairService.printRepairReceipt(user, repairId);
	}

	@GetMapping("/previewReceipt")
	@Operation(summary = "수리 접수증 미리보기", description = "수리접수 서명 시 미리보기 보여주는 API")
	public ResponseEntity<List<byte[]>> previewRepairReceipt(@AuthenticationPrincipal User user,
			@RequestParam(value = "repairId") Long repairId) {
		return repairService.previewRepairReceipt(user, repairId);
	}

	@PostMapping("/deliver")
	@Operation(summary = "수리 인도완료", description = "1. 수리 ID 및 서명 파일을 FormData로 전달\n"
			+ "2. 결제 완료된 건에서만 인도완료 버튼 표시")
	public ResponseEntity deliverRepair(
			@RequestParam(name = "repairId") Long repairId,
			@RequestParam(name = "deliverSignature") MultipartFile signature
	) {
		return DefaultRes.build(null, repairService.deliverRepair(repairId, signature));
	}

	@PostMapping("/deliverCancel")
	@Operation(summary = "수리 인도 취소", description = "인도 완료 건에서만 인도완료 취소 버튼 표시")
	public ResponseEntity deliverCancelRepair(@Valid @RequestBody DeliverCancelRepairReq req) {
		return DefaultRes.build(null, repairService.deliverCancelRepair(req.getRepairId()));
	}

	@GetMapping("/printDeliver")
	@Operation(summary = "수리 인도완료증 출력", description = "인도완료 건에서만 출력 버튼 표시")
	public ResponseEntity<byte[]> printRepairDeliver(@AuthenticationPrincipal User user,
			@RequestParam(value = "repairId") Long repairId) {
		return repairService.printRepairDeliver(user, repairId);
	}

	@GetMapping("/previewDeliver")
	@Operation(summary = "수리 인도완료증 미리보기", description = "인도완료 서명 시 미리보기 보여주는 API")
	public ResponseEntity<List<byte[]>> previewRepairDeliver(@AuthenticationPrincipal User user,
			@RequestParam(value = "repairId") Long repairId) {
		return repairService.previewRepairDeliver(user, repairId);
	}

    @GetMapping("/excel-download")
    @Operation(summary = "수리 목록 조회 엑셀 다운로드")
    @PreAuthorize("@authValidator.validateFranchisePrintAuthority(#user, #req.franchiseId, \"EXCEL\")")
    public ResponseEntity<byte[]> excelDownload(@ParameterObject GetRepairListReq req,
                                                @AuthenticationPrincipal User user) {
        try {
            byte[] excel = repairService.excelDownload(req);
            String fileName = com.hanahearing.common.utils.ExcelUtils.generateExcelFileName("수리목록");
            return com.hanahearing.common.utils.ExcelUtils.createExcelResponse(excel, fileName);
        } catch (java.io.IOException e) {
            throw new RuntimeException("엑셀 생성 실패", e);
        }
    }
}
