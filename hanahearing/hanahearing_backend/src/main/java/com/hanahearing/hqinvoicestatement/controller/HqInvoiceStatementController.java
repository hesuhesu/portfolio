package com.hanahearing.hqinvoicestatement.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.hqinvoicestatement.dto.InvoiceStatementDetailRes;
import com.hanahearing.hqinvoicestatement.dto.IssueMonthlyInvoiceAllReq;
import com.hanahearing.hqinvoicestatement.dto.IssueMonthlyInvoiceSingleReq;
import com.hanahearing.hqinvoicestatement.dto.SearchInvoiceReq;
import com.hanahearing.hqinvoicestatement.dto.SearchInvoiceRes;
import com.hanahearing.hqinvoicestatement.service.HqInvoiceStatementService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/hqInvoiceStatement")
@Tag(name = "청구서 조회", description = "청구서 조회 API")
public class HqInvoiceStatementController {


	private final HqInvoiceStatementService hqInvoiceStatementService;


	@GetMapping
	@Operation(summary = "청구서 조회 검색")
	public ResponseEntity<SearchInvoiceRes> getHqInvoiceStatementList(@ParameterObject
			SearchInvoiceReq req) {

		return DefaultRes.build(hqInvoiceStatementService.getInvoiceStatementList(req));

	}

	@GetMapping("/{hqInvoiceStatementId}")
	@Operation(summary = "청구서 상세 조회")
	public ResponseEntity<InvoiceStatementDetailRes> getHqInvoiceStatementDetail(@PathVariable Long hqInvoiceStatementId) {

		return DefaultRes.build(hqInvoiceStatementService.getInvoiceStatementDetail(hqInvoiceStatementId));

	}

	@PostMapping("/{franchiseId}")
	@Operation(summary = "가맹점 월별 청구서 생성", description = "statementMonth의 경우 해당달의 1일로 전송해야함 (ex "
			+ "25년 09월 "
			+ "청구서의 경우 2025-09-01")
	public ResponseEntity<InvoiceStatementDetailRes> issueMonthlyInvoice(@PathVariable Long franchiseId,
			@RequestBody IssueMonthlyInvoiceSingleReq req) {

		return DefaultRes.build(hqInvoiceStatementService.issueFranchiseMonthlyInvoice(req));

	}

	@PostMapping("/allFranchise")
	@Operation(summary = "전체 가맹점 월별 청구서 생성", description = "statementMonth의 경우 해당달의 1일로 전송해야함 (ex "
			+ "25년 09월 "
			+ "청구서의 경우 2025-09-01")
	public ResponseEntity<?> issueAllFranchisesMonthlyInvoice(
			@RequestBody IssueMonthlyInvoiceAllReq req) {

		return DefaultRes.build(hqInvoiceStatementService.issueAllFranchisesMonthlyInvoice(req));

	}



}
