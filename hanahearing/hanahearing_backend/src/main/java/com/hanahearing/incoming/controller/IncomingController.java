package com.hanahearing.incoming.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.Incoming;
import com.hanahearing.domain.User;
import com.hanahearing.incoming.dto.IncomingSearchReq;
import com.hanahearing.incoming.dto.IncomingSearchRes;
import com.hanahearing.incoming.dto.OrderInfoRes;
import com.hanahearing.incoming.dto.OrderItemRes;
import com.hanahearing.incoming.dto.OrderListReq;
import com.hanahearing.incoming.dto.OrderListRes;
import com.hanahearing.incoming.dto.OrderListSearchRes;
import com.hanahearing.incoming.dto.UpdateIncomingReq;
import com.hanahearing.incoming.service.IncomingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/incoming")
@Tag(name = "입고 관리", description = "입고 관리 API")
public class IncomingController {

	private final IncomingService incomingService;



	//	입고 검색 목록
	@GetMapping
	@Operation(summary = "입고 목록 조회", description = "선택한 화면의 가맹점 id도 보내야함")
	public ResponseEntity<IncomingSearchRes> getIncomingList(@ParameterObject IncomingSearchReq req) {

		return DefaultRes.build(incomingService.getIncomingList(req));
	}

	// 입고 등록
	@PostMapping
	@Operation(summary = "입고 등록")
	public ResponseEntity<Incoming> insertFranchise(@RequestBody Incoming req) {

		Incoming created = incomingService.insertIncoming(req);
		return DefaultRes.buildCreateMsg(created);
	}

	@PostMapping("/hq")
	@PreAuthorize("@authValidator.validateIsAdmin(#user)")
	@Operation(summary = "본부용 입고 등록(주문 안하고 등록되게끔)")
	public ResponseEntity<Incoming> insertHQ(@RequestBody Incoming req, @AuthenticationPrincipal User user) {
		Incoming created = incomingService.insertIncomingForHQ(req);
		return DefaultRes.buildCreateMsg(created);
	}

	// 입고 수정 (품목 삭제도 필요)
	@PutMapping("/{incomingId}")
	@Operation(summary = "입고 수정")
	public ResponseEntity<Incoming> updateIncoming(
			@PathVariable int incomingId,
			@RequestBody UpdateIncomingReq req) {

		req.setIncomingId(incomingId);

		return DefaultRes.buildUpdateMsg(incomingService.updateIncoming(req));
	}

// 입고 취소
	@PutMapping("/{incomingId}/cancel")
	@Operation(summary = "입고 취소")
	public ResponseEntity<?> cancelIncoming(
			@PathVariable int incomingId) {

		incomingService.cancelIncoming(incomingId);
		return DefaultRes.buildSaveMsg();
	}



	// 입고 상세
	@GetMapping("/{incomingId}")
	@Operation(summary = "입고 상세")
	public ResponseEntity<Incoming> getIncomingDetail(@PathVariable int incomingId) {
		return DefaultRes.build(incomingService.getIncomingDetail(incomingId));
	}

	//	발주 완료 상태인 주문 건 list 불러오기
	@GetMapping("/{franchiseId}/orders")
	@Operation(summary = "주문 목록 조회")
	public ResponseEntity<OrderListRes> getOrderActiveList(@PathVariable int franchiseId,
			@ParameterObject OrderListReq req) {

		req.setFranchiseId(franchiseId);

		return DefaultRes.build(incomingService.getOrderActiveList(req));
	}


//	주문 품목 조회
	@GetMapping("/{ordersId}/orderItems")
	@Operation(summary = "주문 정보 조회")
	public ResponseEntity<OrderInfoRes> getOrderItemListByOrdersId(@PathVariable int ordersId) {

		return DefaultRes.build(incomingService.getOrderItemListByOrdersId(ordersId));
	}






}
