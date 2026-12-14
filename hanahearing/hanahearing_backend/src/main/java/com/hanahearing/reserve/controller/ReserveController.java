package com.hanahearing.reserve.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.common.utils.RequestContext;
import com.hanahearing.reserve.dto.request.InsertReserveReq;
import com.hanahearing.reserve.dto.request.UpdateReserveReq;
import com.hanahearing.reserve.dto.request.UpdateReserveStatusReq;
import com.hanahearing.reserve.dto.request.ValidReserveAtReq;
import com.hanahearing.reserve.service.ReserveService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/reserve")
@Tag(name = "예약 컨트롤러", description = "")
public class ReserveController {

	private final ReserveService reserveService;

	@PostMapping
	@Operation(summary = "예약 등록")
	public ResponseEntity<Long> insertReserve(@Valid @RequestBody InsertReserveReq req) {
		// SMS soft-fail 시 RequestContext에 안내 문구가 실릴 수 있음
		Long response = reserveService.insertReserve(req);
		return DefaultRes.buildCreateExtraMsg(response, RequestContext.get("extraMsg"));
	}

	@PutMapping
	@Operation(summary = "예약 수정")
	public ResponseEntity<Long> updateReserve(@Valid @RequestBody UpdateReserveReq req) {
		Long response = reserveService.updateReserve(req);
		return DefaultRes.buildUpdateExtraMsg(response, RequestContext.get("extraMsg"));
	}

	@DeleteMapping(value = "{reserveId}")
	@Operation(summary = "예약 삭제")
	public ResponseEntity<?> deleteReserve(@PathVariable Long reserveId) {

		reserveService.deleteReserve(reserveId);

		return DefaultRes.buildDeleteMsg();
	}


	@PutMapping(value = "status")
	@Operation(summary = "예약 상태 수정")
	public ResponseEntity updateReserveStatus(@Valid @RequestBody UpdateReserveStatusReq req) {
		reserveService.updateReserveStatus(req);
		return DefaultRes.buildUpdateExtraMsg(RequestContext.get("extraMsg"));
	}

	@GetMapping(value = "validAt")
	@Operation(summary = "예약 가능 시간 판별")
	public ResponseEntity<String> validAt(ValidReserveAtReq req) {
		return DefaultRes.build(reserveService.validAt(req));
	}
}
