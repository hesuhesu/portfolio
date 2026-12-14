package com.hanahearing.schedule.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.middle.CustomerMiddleCardCommon;
import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.customer.service.CustomerMiddleService;
import com.hanahearing.schedule.dto.request.GetScheduleCalendarReq;
import com.hanahearing.schedule.dto.response.GetScheduleCalendarRes;
import com.hanahearing.schedule.service.ScheduleService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/schedule")
@Tag(name = "일정관리 컨트롤러", description = "")
public class ScheduleController {

	private final ScheduleService scheduleService;
	private final CustomerMiddleService customerMiddleService;

	@PostMapping("calendar")
	@Operation(description = "좌측 캘린더 조회")
	public ResponseEntity<GetScheduleCalendarRes> getScheduleCalendar(
			@Valid @RequestBody GetScheduleCalendarReq req) {
		return DefaultRes.build(scheduleService.getScheduleCalendar(req));
	}

	@PostMapping("card")
	@Operation(description = "우측 카드 조회")
	public ResponseEntity<List<CustomerMiddleCardCommon>> getScheduleCard(
			@Valid @RequestBody GetCustomerMiddleCardReq req) {
		return DefaultRes.build(customerMiddleService.getCustomerMiddleCard(req));
	}
}
