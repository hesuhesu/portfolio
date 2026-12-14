package com.hanahearing.customer.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.consult.ConsultRecommendationRes;
import com.hanahearing.customer.dto.consult.CustomerConsultReq;
import com.hanahearing.customer.dto.consult.SearchConsultReq;
import com.hanahearing.customer.dto.consult.SearchConsultRes;
import com.hanahearing.customer.service.CustomerConsultService;
import com.hanahearing.domain.CustomerConsult;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;

import jakarta.validation.Valid;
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
@RequestMapping("/api/customer/consult")
@Tag(name = "고객 AI 상담", description = "고객 AI 상담")
public class CustomerConsultController {

		private final CustomerConsultService customerConsultService;

	@GetMapping
	@Operation(summary = "고객 상담 내역 검색")
	public ResponseEntity<SearchConsultRes> getCustomerConsult(@ParameterObject SearchConsultReq req) {

		return DefaultRes.build(customerConsultService.getCustomerConsultList(req));
	}


	@PostMapping("/{customerId}")
	@Operation(summary = "AI 상담 등록")
	public ResponseEntity<CustomerConsult> analyzeConsult(	@PathVariable Long customerId,
			@RequestBody @Valid CustomerConsultReq req) {

		req.setCustomerId(customerId);

		return DefaultRes.build(customerConsultService.analyzeConsult(req));
	}



}
