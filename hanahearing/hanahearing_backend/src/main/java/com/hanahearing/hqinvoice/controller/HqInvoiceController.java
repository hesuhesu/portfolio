package com.hanahearing.hqinvoice.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.HqInvoice;
import com.hanahearing.domain.User;
import com.hanahearing.hqinvoice.dto.HqInvoiceReq;
import com.hanahearing.hqinvoice.dto.SearchHqInvoiceReq;
import com.hanahearing.hqinvoice.dto.SearchHqInvoiceRes;
import com.hanahearing.hqinvoice.dto.UpdateHqInvoicePayAvailableFlagReq;
import com.hanahearing.hqinvoice.service.HqInvoiceService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/hqInvoice")
@Tag(name = "청구서 관리", description = "청구서 관리 API")
public class HqInvoiceController {


	private final HqInvoiceService hqInvoiceService;


	@PostMapping
	@Operation(summary = "청구서 신규 등록 및 발행")
	public ResponseEntity<HqInvoice> insertHqInvoice(@AuthenticationPrincipal User user,
			@RequestBody HqInvoiceReq req) {

		req.setUserId(user.getUserId());

		return DefaultRes.buildCreateMsg(hqInvoiceService.insertHqInvoice(req));

	}

	@GetMapping
	@Operation(summary = "청구서 관리 검색")
	public ResponseEntity<SearchHqInvoiceRes> searchHqInvoice(
			@ParameterObject SearchHqInvoiceReq req) {

		return DefaultRes.build(hqInvoiceService.searchHqInvoice(req));

	}

	@PostMapping("taxReIssue/{hqInvoiceId}")
	@Operation(summary = "세금 계산서 재발행", description = "재발행 실행 후 데이터 저장까지 이뤄집니다.")
	public ResponseEntity<HqInvoice> ReIssueTaxInvoice(@RequestBody HqInvoice hqInvoice,
			@PathVariable Integer hqInvoiceId) {

		return DefaultRes.buildSaveMsg(hqInvoiceService.reIssueTaxInvoice(hqInvoice));
	}

	@PostMapping("/{hqInvoiceId}")
	@Operation(summary = "청구서 수정")
	public ResponseEntity<HqInvoice> updateHqInvoice(@AuthenticationPrincipal User user,
			@RequestBody HqInvoice hqInvoice) {

		hqInvoice.setUserId(user.getUserId());

		return DefaultRes.buildSaveMsg(hqInvoiceService.updateHqInvoice(hqInvoice));
	}

	@PostMapping("/confirm")
	@Operation(summary = "청구서 미수금 납부 가능(허용) 처리")
	public ResponseEntity updateHqInvoicePayAvailableFlag(@AuthenticationPrincipal User user,
			@Valid @RequestBody UpdateHqInvoicePayAvailableFlagReq req) {
		hqInvoiceService.updateHqInvoicePayAvailableFlag(req);

		return DefaultRes.buildUpdateMsg();
	}

	@DeleteMapping("/{hqInvoiceId}")
	@Operation(summary = "청구서 삭제")
	public ResponseEntity<?> deleteHqInvoice(@AuthenticationPrincipal User user,
			@RequestBody HqInvoice hqInvoice) {

		hqInvoiceService.cancelTaxInvoice(hqInvoice);

		return DefaultRes.buildDeleteMsg();
	}


	@GetMapping("/{hqInvoiceId}")
	@Operation(summary = "청구서 상세")
	public ResponseEntity<HqInvoice> getHqInvoiceDetail(@PathVariable Integer hqInvoiceId) {

		return DefaultRes.build(hqInvoiceService.getHqInvoiceDetail(hqInvoiceId));
	}

}
