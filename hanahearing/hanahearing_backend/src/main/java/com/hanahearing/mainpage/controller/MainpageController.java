package com.hanahearing.mainpage.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.memo.Memo;
import com.hanahearing.mainpage.dto.request.GetMainPageMemoDetailReq;
import com.hanahearing.mainpage.dto.request.GetMainPageMemoReq;
import com.hanahearing.mainpage.dto.request.GetMainpageCalendarReq;
import com.hanahearing.mainpage.dto.response.GetMainpageCalendarRes;
import com.hanahearing.mainpage.service.MainpageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/mainpage")
@Tag(name = "메인페이지 컨트롤러", description = "")
public class MainpageController {

	private final MainpageService mainpageService;

	@PostMapping("calendar")
	@Operation(description = "메인페이지 캘린더 조회")
	public ResponseEntity<GetMainpageCalendarRes> getMainCalendar(
			@Valid @RequestBody GetMainpageCalendarReq req) {
		return DefaultRes.build(mainpageService.getMainCalendar(req));
	}

	@GetMapping("/memo")
	@Operation(description = "메인페이지 메모 조회[메모는 최대 30자까지만]")
	public ResponseEntity<List<Memo>> getMainCalendarMemo(
			@Valid @ModelAttribute GetMainPageMemoReq req) {
		return DefaultRes.build(mainpageService.getMainCalendarMemo(req));
	}

	@GetMapping("/memo/detail")
	@Operation(description = "메인페이지 고객 메모 상세 조회")
	public ResponseEntity<Memo> getMainCalendarMemoDetail(
			@ModelAttribute GetMainPageMemoDetailReq req
	) {
		return DefaultRes.build(mainpageService.getMainCalendarMemoDetail(req));
	}

	@PostMapping("/memo/check")
	@Operation(description = "메모 확인 처리")
	public ResponseEntity<Memo> checkMainCalendarMemo(
			@ModelAttribute GetMainPageMemoDetailReq req
	) {
		return DefaultRes.build(mainpageService.checkCalendarMemo(req));
	}

	@PostMapping("/memo/uncheck")
	@Operation(description = "메모 미확인 처리")
	public ResponseEntity<Memo> uncheckMainCalendarMemo(
			@ModelAttribute GetMainPageMemoDetailReq req
	) {
		return DefaultRes.build(mainpageService.uncheckCalendarMemo(req));
	}

}
