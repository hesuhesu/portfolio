package com.hanahearing.account.deposit.controller;


import com.hanahearing.account.deposit.controller.req.DepositSearchReq;
import com.hanahearing.account.deposit.dto.DepositDetailData;
import com.hanahearing.account.deposit.dto.DepositRemarkRequest;
import com.hanahearing.account.deposit.dto.DepositResponse;
import com.hanahearing.account.deposit.dto.DepositSpendRequest;
import com.hanahearing.account.deposit.service.DepositService;
import com.hanahearing.bank.dto.req.DepositRefundReq;
import com.hanahearing.bank.dto.res.RefundDepositRes;
import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.time.LocalDate;
import java.util.List;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@Slf4j
@RestController
@RequestMapping("/api/deposit")
@RequiredArgsConstructor
@Tag(name = "예치금 관리", description = "예치금 사용 내역 조회 및 예치금 사용")
public class DepositController {

	private final DepositService depositService;

	// 1. 예치금 사용
	@PostMapping("/spend")
	@Operation(summary = "예치금 사용")
	public ResponseEntity<Long> saveDepositUsage(
			@RequestBody DepositSpendRequest depositSpendRequest) {
		return DefaultRes.build(depositService.spendDeposit(depositSpendRequest));
	}

	// 3. 입출금 내역 조회 (전체 or 필터)
	@GetMapping("/")
	@Operation(summary = "입출금 내역 조회 (가맹점, 구분, 기간 필터)")
	public ResponseEntity<DepositResponse> findDepositHistoryFiltered(
			@ParameterObject DepositSearchReq req
	) {
		int safePage = (req.getPage() == null || req.getPage() <= 0) ? 1 : req.getPage(); // 디폴트: 1페이지
		int safeSize = (req.getSize() == null || req.getSize() <= 0) ? 10 : req.getSize(); // 디폴트: 10개
		LocalDate endDatePlusOne = req.getEndDate().plusDays(1);
		return DefaultRes.build(
				depositService.findDepositHistoryFiltered(req.getFranchiseId(), req.getType(),
						req.getStartDate(), endDatePlusOne, safePage, safeSize,
						req.getSortBy(), req.getSortDir()));
	}

	// 3. 예치금 잔액 조회
	@PostMapping("/balance")
	@Operation(summary = "예치금 잔액 조회")
	public ResponseEntity<Long> getDepositBalance(@RequestParam Integer franchiseId) {
		return DefaultRes.build(depositService.getDepositBalance(franchiseId));
	}

	// 4. 예치금 내역 상세 조회
	@GetMapping("/{depositId}")
	@Operation(summary = "예치금 사용 내역 상세 조회")
	public ResponseEntity<List<DepositDetailData>> getDepositBalance(@PathVariable Long depositId) {
		return DefaultRes.build(depositService.getDepositDetail(depositId));
	}


	// 5. 예치금 내역 메모 추가
	@PostMapping("/remarks")
	@Operation(summary = "예치금 내역 비고 내용 추가/수정")
	public ResponseEntity<List<Long>> saveDepositUsage(
			@RequestBody List<DepositRemarkRequest> requests) {
		return DefaultRes.build(depositService.updateDepositRemarks(requests));
	}

	@GetMapping("/excel-download")
	@Operation(summary = "입출금 내역 조회 excel download")
	@PreAuthorize("@authValidator.validateFranchisePrintAuthority(#user, #req.franchiseId, \"EXCEL\")")
	public ResponseEntity<byte[]> excelDownload(@ParameterObject DepositSearchReq req,
			@AuthenticationPrincipal User user) {
		try {
			LocalDate endDatePlusOne = req.getEndDate().plusDays(1);
			byte[] excel = depositService.excelDownload(req.getFranchiseId(), req.getType(),
					req.getStartDate(), endDatePlusOne, req.getSortBy(), req.getSortDir());
			String fileName = com.hanahearing.common.utils.ExcelUtils.generateExcelFileName("입출금내역");
			return com.hanahearing.common.utils.ExcelUtils.createExcelResponse(excel, fileName);
		} catch (java.io.IOException e) {
			throw new RuntimeException("엑셀 생성 실패", e);
		}
	}

	@PostMapping("refund")
	@Operation(summary = "예치금 환불(신한은행)")
	@PreAuthorize("@authValidator.validateIsAdmin(#user)")
	public ResponseEntity refundDeposit(@RequestBody DepositRefundReq req,
			@AuthenticationPrincipal User user) throws Exception {
		DepositRefundReq resultReq = depositService.refundDeposit(req, user);

		RefundDepositRes result = depositService.refundDepositBanking(resultReq);

		if (Objects.nonNull(result.getEx())) {
			throw result.getEx();
		}

		return DefaultRes.build();
	}

}