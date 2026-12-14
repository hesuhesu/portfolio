package com.hanahearing.incentive.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.incentive.dto.IncentiveReq;
import com.hanahearing.incentive.dto.IncentiveRes;
import com.hanahearing.incentive.service.IncentiveService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/incentive")
@Tag(name = "인센티브", description = "인센티브 API")
public class IncentiveController {


	private final IncentiveService incentiveService;


	@GetMapping
	@Operation(summary = "인센티브 검색")
	public ResponseEntity<IncentiveRes> searchIncentive(@ParameterObject IncentiveReq req) {

		return DefaultRes.build(incentiveService.getIncentiveList(req));
	}

	@GetMapping("/total")
	@Operation(summary = "인센티브 금액")
	public ResponseEntity<?> getIncentiveTotal(@ParameterObject IncentiveReq req) {

		return DefaultRes.build(incentiveService.getIncentiveTotal(req));
	}






}
