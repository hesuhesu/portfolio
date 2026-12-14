package com.hanahearing.taxinvoice.controller;


import com.baroservice.ws.TaxInvoice;
import com.baroservice.ws.TaxInvoiceTradeLineItem;
import com.hanahearing.common.DefaultRes;
import com.hanahearing.taxinvoice.dto.*;
import com.hanahearing.taxinvoice.service.TaxInvoiceService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/taxInvoice")
@Tag(name = "세금계산서 관리", description = "세금계산서 관리 API")
public class TaxInvoiceController {

			private final TaxInvoiceService taxInvoiceService;


	@GetMapping(value = "/readTaxInvoiceSales")
	@Operation(summary = "매출 세금계산서 조회", description = "")
	public ResponseEntity<TaxInvoiceListRes> readTaxInvoiceSales(@ParameterObject IdDatePaginationReq req) {

		return DefaultRes.build(taxInvoiceService.readTaxInvoiceSales(req));
	}

	@GetMapping(value = "/readTaxInvoicePurchase")
	@Operation(summary = "매입 세금계산서 조회", description = "")
	public ResponseEntity<TaxInvoiceListRes> readTaxInvoicePurchase(@ParameterObject IdDatePaginationReq req) {

		return DefaultRes.build(taxInvoiceService.readTaxInvoicePurchase(req));
	}

	@GetMapping(value = "/readTaxInvoiceItem")
	@Operation(summary = "세금계산서 품목 조회", description = "")
	public ResponseEntity<List<TaxInvoiceTradeLineItem>> readTaxInvoiceItem(@ParameterObject ReadSarTaxInvoiceItemReq req) {

		return DefaultRes.build(taxInvoiceService.readTaxInvoiceItemsRaw(req));
	}

	@GetMapping(value = "/readTaxInvoiceDetail")
	@Operation(summary = "세금계산서 상세 조회", description = "")
	public ResponseEntity<TaxInvoice> readTaxInvoiceDetail(@ParameterObject TaxInvoiceDetailReq req) {

		return DefaultRes.build(taxInvoiceService.readTaxInvoiceDetail(req));
	}

	@PostMapping("/registAndIssue")
	@Operation(summary = "세금계산서 등록 및 발행")
	public ResponseEntity<Integer> registAndIssue(@Valid @RequestBody RegistTaxInvoiceReq req) {
		int result = taxInvoiceService.registAndIssueTaxInvoice(req);
		return DefaultRes.build(result);
	}



}
