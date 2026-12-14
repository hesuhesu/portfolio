package com.hanahearing.customer.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.ChargeListReq;
import com.hanahearing.customer.dto.ChargeListRes;
import com.hanahearing.customer.dto.CopyCustomerReq;
import com.hanahearing.customer.dto.CustomerListRes;
import com.hanahearing.customer.dto.CustomerRegisterRequest;
import com.hanahearing.customer.dto.CustomerRes;
import com.hanahearing.customer.dto.SearchCustomerReq;
import com.hanahearing.customer.dto.SearchCustomerRes;
import com.hanahearing.customer.dto.UpdateCustomerTermsOptionalRequest;
import com.hanahearing.customer.dto.memo.CreateMemoReq;
import com.hanahearing.customer.dto.memo.DeleteMemoReq;
import com.hanahearing.customer.dto.memo.PatchMemoReq;
import com.hanahearing.customer.service.CustomerAudiogramService;
import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.domain.Audiogram;
import com.hanahearing.domain.CustomerHearingAid;
import com.hanahearing.domain.User;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/customer")
@Tag(name = "고객 관리", description = "고객 관리 API")
public class CustomerController {

	private final CustomerService customerService;
	private final CustomerAudiogramService customerAudiogramService;

	@GetMapping
	@Operation(summary = "고객 목록 검색")
	public ResponseEntity<SearchCustomerRes> getCustomerList(
			@AuthenticationPrincipal User user,
			@ParameterObject SearchCustomerReq req) {
		return DefaultRes.build(customerService.getCustomerTodayBirth(user, req));
	}

	@GetMapping("sms/{franchiseId}")
	@Operation(summary = "sms 고객 목록 검색")
	public ResponseEntity<SearchCustomerRes> getSmsCustomerList(@PathVariable Integer franchiseId,
			@ParameterObject SearchCustomerReq req) {

		req.setFranchiseId(franchiseId);

		return DefaultRes.build(customerService.getSmsCustomerList(req));
	}

	@GetMapping("charge/{franchiseId}")
	@Operation(summary = "담당자 list 조회")
	public ResponseEntity<ChargeListRes> getChargeList(@PathVariable Integer franchiseId,
			@ParameterObject ChargeListReq req
	) {

		req.setFranchiseId(franchiseId);

		return DefaultRes.build(customerService.getChargeList(req));
	}


	@GetMapping("/{customerId}")
	@Operation(summary = "고객 상세 조회")
	public ResponseEntity<CustomerRes> getCustomer(
			@PathVariable Long customerId,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(customerService.getCustomerDetail(customerId));
	}

	@PostMapping
	@Operation(summary = "고객 등록")
	public ResponseEntity<?> createCustomer(@RequestBody CustomerRegisterRequest request) {

		return DefaultRes.buildCreateMsg(customerService.createCustomer(request));
	}

	@PostMapping("/{customerId}")
	@Operation(summary = "고객 수정")
	public ResponseEntity<?> updateCustomer(
			@PathVariable Long customerId,
			@RequestBody CustomerRegisterRequest request) {
		customerService.updateCustomer(customerId, request);
		return DefaultRes.buildSaveMsg();
	}

	@PostMapping(value = "/profilePhoto/{customerId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "고객 프로필 사진 등록/수정")
	public ResponseEntity<?> updateCustomerProfileImage(
			@PathVariable Long customerId,
			@RequestPart(required = true) MultipartFile file) {
		customerService.updateCustomerProfileImage(customerId, file);
		return DefaultRes.buildSaveMsg();
	}

	@DeleteMapping("/profilePhoto/{customerId}")
	@Operation(summary = "고객 첨부파일 삭제")
	public ResponseEntity<?> deleteCustomerProfileImage(@PathVariable Long customerId) {

		customerService.deleteCustomerProfileImage(customerId);
		return DefaultRes.buildDeleteMsg();
	}

	@PostMapping(value = "/sign/{customerId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "고객 서명 파일 저장")
	public ResponseEntity<?> updateCustomerSignImage(
			@PathVariable Long customerId,
			@RequestPart(required = true) MultipartFile file,
			@RequestParam(required = false, defaultValue = "Y") String requireAgree,
			@RequestParam(required = false, defaultValue = "N") String optional1Agree,
			@RequestParam(required = false, defaultValue = "N") String optional2Agree) {
		customerService.updateCustomerSignImage(
				customerId, file, requireAgree, optional1Agree, optional2Agree);
		return DefaultRes.buildSaveMsg();
	}

	@PostMapping(value = "/file/{customerId}/{fileType}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "고객 첨부파일 등록", description = "파일 유형 (1.프로필 사진, 2. 오디오그램, 3.이경사진 L, 4.이경사진 R,"
			+ " 5.사진, 6.개인정보동의 서명)")
	public ResponseEntity<?> createCustomerFile(
			@PathVariable Long customerId,
			@PathVariable String fileType,
			@RequestPart(required = true) List<MultipartFile> files) {
		customerService.createCustomerFile(customerId, fileType, files);
		return DefaultRes.buildSaveMsg();
	}


	@DeleteMapping("/{customerId}")
	@Operation(summary = "고객 삭제")
	public ResponseEntity<?> deleteCustomer(@PathVariable Long customerId) {

		customerService.deleteCustomer(customerId);
		return DefaultRes.buildDeleteMsg();
	}

	@DeleteMapping("/file/{customerFileId}")
	@Operation(summary = "고객 첨부파일 삭제")
	public ResponseEntity<?> deleteCustomerFileById(@PathVariable Long customerFileId) {

		customerService.deleteCustomerFileById(customerFileId);
		return DefaultRes.buildDeleteMsg();
	}

	@PostMapping("/customerHearingAid/{customerHearingAidId}")
	@Operation(summary = "고객 보청기 수정(상태변경 포함)")
	public ResponseEntity<?> updateCustomerHearingAid(
			@PathVariable Long customerHearingAidId,
			@RequestBody CustomerHearingAid request) {

		return DefaultRes.buildSaveMsg(customerService.updateCustomerHearingAid(request));
	}

	@DeleteMapping("/customerHearingAid/{customerHearingAidId}")
	@Operation(summary = "고객 보청기 삭제")
	public ResponseEntity<?> deleteCustomerHearingAid(
			@PathVariable Long customerHearingAidId) {

		customerService.deleteHearingAidsById(customerHearingAidId);

		return DefaultRes.buildDeleteMsg();
	}


	@PostMapping("/customerHearingAid")
	@Operation(summary = "고객 보청기 등록")
	public ResponseEntity<?> createCustomerHearingAid(
			@RequestBody CustomerHearingAid request) {

		return DefaultRes.buildSaveMsg(customerService.createCustomerHearingAid(request));
	}


	@PostMapping(value = "/termsAgreement/{customerId}")
	@Operation(summary = "고객 정보 동의")
	public ResponseEntity<?> createCustomerTermsAgreement(
			@PathVariable Long customerId) {
		customerService.createCustomerTermsAgreement(customerId);
		return DefaultRes.buildSaveMsg();
	}

	@PatchMapping("/termsAgreement/{customerId}/optional")
	@Operation(summary = "고객 선택동의 수정", description = "optional1/2만 수정. 서명·필수동의·동의일시는 유지.")
	public ResponseEntity<?> updateCustomerTermsOptional(
			@PathVariable Long customerId,
			@Valid @RequestBody UpdateCustomerTermsOptionalRequest request) {
		customerService.updateCustomerTermsOptional(
				customerId, request.getOptional1Agree(), request.getOptional2Agree());
		return DefaultRes.buildSaveMsg();
	}

	//	엑셀 다운
	@PostMapping(value = "excel")
	@Operation(summary = "고객 목록 엑셀 다운로드")
	public void exportPurchaseOrderExcel(@RequestBody SearchCustomerReq req,
			HttpServletResponse response) {

		try {

			req.setUsePagination(false);

			List<CustomerListRes> list =
					customerService.readExcelList(req);
			String currentDate = new SimpleDateFormat("yyyyMMdd").format(new Date());
			String fileName = "CustomerList" + currentDate + ".xlsx";

			response.setContentType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
			response.setHeader("Content-Disposition", "attachment; filename=\"" + fileName + "\"");

			customerService.generateCustomerListExcel(list, response.getOutputStream());
			response.getOutputStream().flush();
		} catch (IOException e) {
			throw new RuntimeException("엑셀 파일 생성 중 오류 발생", e);
		}
	}

	@GetMapping("/{customerId}/audiogram/default")
	@Operation(summary = "오디오그램 디폴트 보기",
			description = "우측 아코디언 오디오그램에 보여줄 데이터 가져오기(최근검사일)"
	)
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<Audiogram> getCustomerAudiogramDefault(@PathVariable Long customerId,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(customerAudiogramService.getCustomerAudiogramDefault(customerId));
	}

	@GetMapping("/{customerId}/audiograms")
	@Operation(summary = "오디오그램 전체 가져오기",
			description = "오디오그램 모달에 보여줄 데이터 전체 가져오기"
	)
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<List<Audiogram>> getCustomerAudiogramList(@PathVariable Long customerId,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(customerAudiogramService.getCustomerAudiogramList(customerId));
	}

	@PostMapping("/{customerId}/audiogram")
	@Operation(summary = "오디오그램 신규 저장", description = "오디오그램 신규 저장 - 빈 객체 저장 시 기본값으로 초기화됨"
	)
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<?> saveCustomerAudiogram(@PathVariable Long customerId,
			@RequestBody(required = false) Audiogram audiogram,
			@AuthenticationPrincipal User user) {
		// null이거나 빈 객체인 경우 새 객체 생성
		if (audiogram == null) {
			audiogram = new Audiogram();
		}

		audiogram.setCustomerId(customerId);
		audiogram.cleanupGraphData();
		customerAudiogramService.insertCustomerAudiogram(audiogram);
		return DefaultRes.buildSaveMsg(audiogram.getAudiogramId());
	}

	@PutMapping("/{customerId}/audiogram/{audiogramId}")
	@Operation(summary = "오디오그램 수정", description = "오디오그램 수정"
	)
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<?> updateCustomerAudiogram(@PathVariable Long customerId,
			@PathVariable Long audiogramId,
			@RequestBody Audiogram audiogram,
			@AuthenticationPrincipal User user) {
		audiogram.setAudiogramId(audiogramId);
		audiogram.setCustomerId(customerId);
		audiogram.cleanupGraphData();
		customerAudiogramService.updateCustomerAudiogram(audiogram);
		return DefaultRes.buildUpdateMsg(audiogram.getAudiogramId());
	}

	@DeleteMapping("/{customerId}/audiogram/{audiogramId}")
	@Operation(summary = "오디오그램 삭제", description = "오디오그램 삭제")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<?> deleteCustomerAudiogram(@PathVariable Long customerId,
			@PathVariable Long audiogramId,
			@AuthenticationPrincipal User user) {
		customerAudiogramService.deleteCustomerAudiogram(audiogramId);
		return DefaultRes.buildDeleteMsg();
	}

	@PostMapping("/{customerId}/memo")
	@Operation(summary = "고객 메모 작성", description = "고객의 메모를 작성합니다.")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<?> createMemo(
			@AuthenticationPrincipal User user,
			@PathVariable Long customerId,
			@RequestBody CreateMemoReq req
	) {
		return DefaultRes.buildCreateMsg(customerService.createMemo(user, customerId, req));
	}

	@PatchMapping("/memo")
	@Operation(summary = "고객 메모 수정", description = "고객의 메모를 수정합니다.")
	@PreAuthorize("@authValidator.validateMemoId(#user, #req.memoId)")
	public ResponseEntity<?> patchMemo(
			@AuthenticationPrincipal User user,
			@RequestBody PatchMemoReq req
	) {
		return DefaultRes.buildUpdateMsg(customerService.patchMemo(user, req));
	}

	@DeleteMapping("/memo")
	@Operation(summary = "고객 메모 삭제", description = "고객 메모를 삭제합니다.")
	@PreAuthorize("@authValidator.validateMemoId(#user, #req.memoId)")
	public ResponseEntity<?> deleteMemo(
			@AuthenticationPrincipal User user,
			@RequestBody DeleteMemoReq req
	) {
		customerService.deleteMemo(user, req);
		return DefaultRes.buildDeleteMsg();
	}

	@PostMapping("/copy")
	@Operation(summary = "타 가맹점으로 유저 데이터 보내기")
	public ResponseEntity copyCustomer(@RequestBody CopyCustomerReq req) {
		customerService.copyCustomer(req);

		return DefaultRes.build();
	}
}
