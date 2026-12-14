package com.hanahearing.customer.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.middle.CustomerMiddleCardCommon;
import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.customer.service.CustomerMiddleService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/customer/middle")
@Tag(name = "고객 관리 - 고객정보 중간 탭 컨트롤러", description = "")
public class CustomerMiddleController {

	private final CustomerMiddleService customerMiddleService;

	@GetMapping
	@Operation(summary = "고객관리 상담, 판매, 수리 예약 등 카드 검색",
			description = "무한 스크롤로 하루 단위(최신 날짜부터 하루씩 어제로) 조회\n"
					+ "검색 시 radio(전체, 판매 등 분류) 선택 시 카드 목록에 바로 반영(별도 조회버튼 클릭 없이 바로 반영)"
	)
	public ResponseEntity<List<CustomerMiddleCardCommon>> getCustomerMiddleCard(
			GetCustomerMiddleCardReq req) {
		return DefaultRes.build(customerMiddleService.getCustomerMiddleCard(req));
	}
}
