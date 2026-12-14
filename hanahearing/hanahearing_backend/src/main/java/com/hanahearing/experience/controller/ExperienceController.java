package com.hanahearing.experience.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.common.utils.RequestContext;
import com.hanahearing.domain.User;
import com.hanahearing.experience.dto.model.ExperienceCalendarData;
import com.hanahearing.experience.dto.model.ExperienceDetailData;
import com.hanahearing.experience.dto.request.*;
import com.hanahearing.experience.dto.response.GetExperiencePresaleListRes;
import com.hanahearing.experience.service.ExperienceService;
import com.hanahearing.van.service.VanPaymentFailLogService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/experience")
@Tag(name = "체험 컨트롤러", description = "")
public class ExperienceController {

	private final ExperienceService experienceService;
	private final VanPaymentFailLogService vanPaymentFailLogService;

	@GetMapping
	@Operation(summary = "체험 캘린더 조회")
	public ResponseEntity<List<ExperienceCalendarData>> getExperienceCalendar(
			@Valid GetExperienceCalendarReq req) {
		return DefaultRes.build(experienceService.getExperienceCalendar(req));
	}

	@GetMapping("/presale/list")
	@Operation(summary = "체험 선결제상품 목록 조회",
			description = "재고 미할당 체험 품목(EXP/RENT). 현장청음(ONSITE)은 제외")
	public ResponseEntity<GetExperiencePresaleListRes> getExperiencePresaleList(
			@AuthenticationPrincipal User user,
			@RequestParam Integer franchiseId,
			@RequestParam(required = false) String customerName,
			@RequestParam(required = false) String productName,
			@RequestParam(required = false) List<Long> excludeExperienceDetailIds,
			@RequestParam(defaultValue = "1") Integer page,
			@RequestParam(defaultValue = "10") Integer size) {
		return ResponseEntity.ok(experienceService.getExperiencePresaleList(
				user, franchiseId, customerName, productName, excludeExperienceDetailIds, page, size));
	}

	@GetMapping("/{id}")
	@Operation(summary = "체험 상세 조회")
	public ResponseEntity<ExperienceDetailData> getExperienceDetail(
			@PathVariable(value = "id") Long experienceId) {
		return DefaultRes.build(experienceService.getExperienceDetail(experienceId));
	}

	@PostMapping
	@Operation(summary = "체험 등록")
	public ResponseEntity<Long> insertExperience(
			@AuthenticationPrincipal User user,
			@Valid @RequestPart InsertExperienceReq req,
			@RequestPart(required = false) MultipartFile acceptance,
			@RequestPart(required = false) MultipartFile idcopy,
			@RequestPart(required = false) MultipartFile acceptanceSignature,
			@RequestPart(required = false) MultipartFile acceptanceAgentSignature
	) {
		req.setManagerId(Long.valueOf(user.getUserId()));

		// 체험 등록·결제 연동 시 C2/W2/E SMS soft-fail 안내가 RequestContext에 실릴 수 있음
		Long response = experienceService.insertExperience(req, acceptance, idcopy,
				acceptanceSignature, acceptanceAgentSignature);
		return DefaultRes.buildCreateExtraMsg(response, RequestContext.get("extraMsg"));
	}

	@PutMapping
	@Operation(summary = "체험 수정", description = """
			파일 교체 및 삭제 여부는 새 파일이 업로드 되었는지(null이 아닌지)와 req의 removeFlag로 판별
			1. 파일 null 아니면 무조건 새 파일로 교체
			2. 파일 null, removeFlag true면 파일 삭제만 함
			3. 파일 null, removeFlag false면 파일 관련 동작 없음
			""")
	public ResponseEntity<Long> updateExperience(
			@Valid @RequestPart UpdateExperienceReq req,
			@RequestPart(required = false) MultipartFile acceptance,
			@RequestPart(required = false) MultipartFile idcopy,
			@RequestPart(required = false) MultipartFile acceptanceSignature,
			@RequestPart(required = false) MultipartFile acceptanceAgentSignature
	) {
		Long response = experienceService.updateExperience(req, acceptance, idcopy,
				acceptanceSignature, acceptanceAgentSignature);
		return DefaultRes.buildUpdateExtraMsg(response, RequestContext.get("extraMsg"));
	}

	@PostMapping("/requestPayment")
	@Operation(summary = "체험 결제 요청", description = """
			결제는 1차 결제, 2차 결제까지 있음
			- 1차 결제 완료 시 체험 중 상태가 되며, 2차 결제 완료 시 해당 체험 제품을 판매한 것으로 취급
			- 체험 상품 판매 시(2차 결제 완료 시) 일정 관리 메뉴에서 해당 체험 건이 판매 건처럼 보여야 됨
			- 1차 결제 금액은 등록 시 입력한 선수금으로 세팅 및 고정(변경 불가)
			- 2차 결제는 1차 결제 완료 건이 있을 때 진행
			- 2차 결제 시 금액은 (상품 가격 - 선수금)으로 세팅(변경 가능)
			- 2차 결제 시 상품 가격은 상품 데이터 속 hqPrice, phPrice 등 가맹점 별 가격이 다른데, 이 중 현재 선택된 가맹점의 가격이 되어야 함
			""")
	public ResponseEntity requestExperiencePayment(
			@AuthenticationPrincipal User user,
			@Valid @RequestBody RequestExperiencePaymentReq req) {
		req.setRegisteredBy(user.getUserId());

		try {
			// 결제 완료 시 C2/W2/E SMS soft-fail 안내가 RequestContext에 실릴 수 있음
			String msg = experienceService.requestExperiencePayment(req);
			return DefaultRes.build(null, DefaultRes.withExtraMsg(msg, RequestContext.get("extraMsg")));
		} catch (RuntimeException e) {
			vanPaymentFailLogService.logExperienceBePersist(req, req.getExperienceId(), e);
			throw e;
		}
	}

	@PostMapping("/cancelPayment")
	@Operation(summary = "체험 결제 개별 취소")
	public ResponseEntity cancelExperiencePayment(
			@AuthenticationPrincipal User user,
			@Valid @RequestBody CancelExperiencePaymentReq req) {
		req.setUserId(user.getUserId());

		return DefaultRes.build(null, experienceService.cancelExperiencePayment(req));
	}

	@PostMapping("/refund")
	@Operation(summary = "체험 취소", description = """
			- 결제 완료 건이 없는 상태에서만 체험 취소가 가능함(단말기에서 일괄 취소가 불가능하고, 순차적으로 처리하려고 시도해도 무결성 보장 못함)
			- 체험 취소된 건은 상세보기 버튼만 표시
			""")
	public ResponseEntity refundExperience(@AuthenticationPrincipal User user,
			@Valid @RequestBody RefundExperienceReq req) {
		req.setUserId(user.getUserId());

		return DefaultRes.build(null, experienceService.refundExperience(user, req));
	}

	@PostMapping("/retrieve")
	@Operation(summary = "체험 회수")
	public ResponseEntity retrieveExperience(@Valid @RequestBody RetrieveExperienceReq req) {
		return DefaultRes.build(null, experienceService.retrieveExperience(req));
	}

	@PostMapping("/retrieveCancel")
	@Operation(summary = "체험 회수 취소")
	public ResponseEntity retrieveCancelExperience(@Valid @RequestBody RetrieveExperienceReq req) {
		return DefaultRes.build(null, experienceService.retrieveCancelExperience(req));
	}

	@PostMapping("/deliver")
	@Operation(summary = "체험 인도완료")
	public ResponseEntity deliverExperience(
			@RequestParam(name = "experienceId") Long experienceId,
			@RequestParam(name = "deliverSignature") MultipartFile signature) {
		return DefaultRes.build(null, experienceService.deliverExperience(experienceId, signature));
	}

	@PostMapping("/deliverCancel")
	@Operation(summary = "체험 인도 취소")
	public ResponseEntity deliverCancelExperience(
			@Valid @RequestBody DeliverCancelExperienceReq req) {
		return DefaultRes.build(null, experienceService.deliverCancelExperience(req.getExperienceId()));
	}

	@GetMapping("/printDeliver")
	@Operation(summary = "체험 인도완료증 출력")
	public ResponseEntity<byte[]> printExperienceDeliver(@AuthenticationPrincipal User user,
			@RequestParam(value = "experienceId") Long experienceId) {
		return experienceService.downloadExperienceDeliverPrint(user, experienceId);
	}

	@GetMapping("/previewDeliverPrint")
	@Operation(summary = "체험 인도완료증 미리보기")
	public ResponseEntity<List<byte[]>> previewExperienceDeliverPrint(
			@AuthenticationPrincipal User user,
			@RequestParam(value = "experienceId") Long experienceId) {
		return experienceService.previewExperienceDeliverPrint(user, experienceId);
	}

	@GetMapping("/printContract")
	@Operation(summary = "체험 구매계약서 출력")
	public ResponseEntity<byte[]> printExperienceContract(@AuthenticationPrincipal User user,
			@RequestParam(value = "experienceId") Long experienceId) {
		return experienceService.downloadExperienceContractPrint(user, experienceId);
	}

	@GetMapping("/previewContractPrint")
	@Operation(summary = "체험 구매계약서 미리보기")
	public ResponseEntity<List<byte[]>> previewExperienceContractPrint(
			@AuthenticationPrincipal User user,
			@RequestParam(value = "experienceId") Long experienceId) {
		return experienceService.previewExperienceContractPrint(user, experienceId);
	}

	@GetMapping("/previewAcceptancePrint")
	@Operation(summary = "체험 동의정보 미리보기")
	public ResponseEntity<List<byte[]>> previewExperienceAcceptancePrint(
			@AuthenticationPrincipal User user,
			@RequestParam(value = "experienceId") Long experienceId) {
		return experienceService.previewExperienceAcceptancePrint(experienceId);
	}

	@GetMapping("/printAcceptance")
	@Operation(summary = "체험 동의정보 출력")
	public ResponseEntity<byte[]> printExperienceAcceptance(@AuthenticationPrincipal User user,
			@RequestParam(value = "experienceId") Long experienceId) {
		return experienceService.downloadExperienceAcceptance(experienceId);
	}
}
