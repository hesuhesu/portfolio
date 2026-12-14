package com.hanahearing.hqprocesshistory.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.HqInvoice;
import com.hanahearing.domain.HqProcessHistory;
import com.hanahearing.hqinvoice.dto.HqInvoiceReq;
import com.hanahearing.hqinvoice.dto.SearchHqInvoiceReq;
import com.hanahearing.hqinvoice.dto.SearchHqInvoiceRes;
import com.hanahearing.hqinvoice.service.HqInvoiceService;
import com.hanahearing.hqprocesshistory.dto.SearchHqProcessHistoryReq;
import com.hanahearing.hqprocesshistory.dto.SearchHqProcessHistoryRes;
import com.hanahearing.hqprocesshistory.service.HqProcessHistoryService;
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
@RequestMapping("/api/hqProcessHistory")
@Tag(name = "본부 처리 내역", description = "본부 처리 내역 API")
public class HqProcessHistoryController {


	private final HqProcessHistoryService hqProcessHistoryService;


	@PostMapping
	@Operation(summary = "본부 처리 내역 등록")
	public ResponseEntity<?> createHqProcessHistory(@RequestBody HqProcessHistory req) {

 			hqProcessHistoryService.createHqProcessHistory(req);

		return DefaultRes.buildCreateMsg();

	}

	@GetMapping
	@Operation(summary = "본부 처리 내역 검색")
	public ResponseEntity<SearchHqProcessHistoryRes> searchHqInvoice(@ParameterObject SearchHqProcessHistoryReq req) {

		return DefaultRes.build(hqProcessHistoryService.searchHqProcessHistory(req));
	}


}
