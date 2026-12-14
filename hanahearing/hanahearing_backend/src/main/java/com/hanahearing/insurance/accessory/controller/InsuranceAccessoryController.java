package com.hanahearing.insurance.accessory.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.InsuranceAccessoryFile;
import com.hanahearing.domain.InsuranceDocumentPrintLog;
import com.hanahearing.domain.User;
import com.hanahearing.domain.enums.InsuranceFileType;
import com.hanahearing.insurance.accessory.controller.req.AuthorizationReq;
import com.hanahearing.insurance.accessory.controller.req.InsuranceAccessorySearchReq;
import com.hanahearing.insurance.accessory.controller.req.PaymentClaimReq;
import com.hanahearing.insurance.accessory.controller.req.StandardContractReq;
import com.hanahearing.insurance.accessory.controller.res.InsuranceAccessoryDetailRes;
import com.hanahearing.insurance.accessory.controller.res.InsuranceAccessoryDocumentRes;
import com.hanahearing.insurance.accessory.controller.res.InsuranceAccessorySearchRes;
import com.hanahearing.insurance.accessory.service.InsuranceAccessoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import net.sf.jasperreports.engine.JRException;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/insurance/accessory")
@Tag(name = "보조기기 급여지급 청구 관리", description = "보조기기 급여지급 청구 관리 API")
@Slf4j
public class InsuranceAccessoryController {

	private final InsuranceAccessoryService insuranceAccessoryService;

	@GetMapping("/search")
	@Operation(summary = "보조기기 급여지급 청구 목록 검색")
    @PreAuthorize("@authValidator.validateFranchiseId(#user, #req.franchiseId)")
    public ResponseEntity<InsuranceAccessorySearchRes> searchInsuranceAccessories(
			@ParameterObject InsuranceAccessorySearchReq req,
			@AuthenticationPrincipal User user) {
		InsuranceAccessorySearchRes response = insuranceAccessoryService.searchInsuranceAccessories(req);
		return DefaultRes.build(response);
	}

	@GetMapping("/{insuranceDocumentId}")
	@Operation(summary = "보조기기 급여지급 청구 상세조회")
	@PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
	public ResponseEntity<InsuranceAccessoryDetailRes> getInsuranceAccessorySaleDetail(
			@PathVariable Long insuranceDocumentId,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(insuranceAccessoryService.getInsuranceAccessorySaleDetail(insuranceDocumentId, user));
	}

	@PostMapping("/{insuranceDocumentId}/files")
	@Operation(summary = "보험 파일 업로드",
			description = "보조기기 급여지급 청구에 필요한 파일을 업로드합니다. " +
					"업로드 성공 시 파일 정보를 반환하며, fileKey를 사용하여 /hanahearingFile/insurance_accessory/{fileKey} 경로로 다운로드할 수 있습니다.")
	@PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
	public ResponseEntity<List<InsuranceAccessoryFile>> uploadFile(
			@PathVariable Long insuranceDocumentId,
			@Parameter(description = "파일 타입 (PRESCRIPTION, PRESCRIPTION_TEST, PAYMENT_RECEIPT, TAX_INVOICE, HEARING_AID_BARCODE, IDENTIFICATION, INSPECTION_CONFIRMATION, INSPECTION_CONFIRMATION_TEST, OTHER_DOCUMENTS)",
					example = "PRESCRIPTION")
			@RequestParam InsuranceFileType fileType,
			@Parameter(description = "업로드할 파일 목록")
			@RequestParam(value = "files", required = false) List<MultipartFile> files,
			@RequestParam(value = "file", required = false) MultipartFile file,
			@AuthenticationPrincipal User user) {

		List<MultipartFile> uploadTargets = files;
		if ((uploadTargets == null || uploadTargets.isEmpty()) && file != null) {
			uploadTargets = List.of(file);
		}
		List<InsuranceAccessoryFile> uploadedFiles = insuranceAccessoryService.uploadFiles(
			insuranceDocumentId, fileType, uploadTargets, user);
		return DefaultRes.build(uploadedFiles, "파일 업로드가 완료되었습니다.");
	}

	@PutMapping("/{insuranceDocumentId}/files")
	@Operation(summary = "보험 파일 교체",
		description = "기존 파일을 새 파일로 교체합니다. 기존 파일이 없는 경우에도 새 파일이 업로드됩니다. " +
				"교체 성공 시 파일 정보를 반환하며, fileKey를 사용하여 /hanahearingFile/insurance_accessory/{fileKey} 경로로 다운로드할 수 있습니다.")
	@PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
	public ResponseEntity<List<InsuranceAccessoryFile>> replaceFile(
			@PathVariable Long insuranceDocumentId,
			@Parameter(description = "파일 타입 (PRESCRIPTION, PRESCRIPTION_TEST, PAYMENT_RECEIPT, TAX_INVOICE, HEARING_AID_BARCODE, IDENTIFICATION, INSPECTION_CONFIRMATION, INSPECTION_CONFIRMATION_TEST, OTHER_DOCUMENTS)",
					example = "PRESCRIPTION")
			@RequestParam InsuranceFileType fileType,
			@Parameter(description = "교체할 파일 목록")
			@RequestParam(value = "files", required = false) List<MultipartFile> files,
			@RequestParam(value = "file", required = false) MultipartFile file,
			@AuthenticationPrincipal User user) {

		List<MultipartFile> replaceTargets = files;
		if ((replaceTargets == null || replaceTargets.isEmpty()) && file != null) {
			replaceTargets = List.of(file);
		}
		List<InsuranceAccessoryFile> replacedFiles = insuranceAccessoryService.replaceFiles(
			insuranceDocumentId, fileType, replaceTargets, user);
		return DefaultRes.build(replacedFiles, "파일 교체가 완료되었습니다.");
	}

	@DeleteMapping("/{insuranceDocumentId}/files")
	@Operation(summary = "보험 파일 삭제",
			description = "보조기기 급여지급 청구에서 특정 타입의 파일을 삭제합니다.")
	@PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
	public ResponseEntity<DefaultRes> deleteFile(
			@PathVariable Long insuranceDocumentId,
			@Parameter(description = "삭제할 파일 타입 (PRESCRIPTION, PRESCRIPTION_TEST, PAYMENT_RECEIPT, TAX_INVOICE, HEARING_AID_BARCODE, IDENTIFICATION, INSPECTION_CONFIRMATION, INSPECTION_CONFIRMATION_TEST, OTHER_DOCUMENTS)",
					example = "PRESCRIPTION")
			@RequestParam InsuranceFileType fileType,
			@RequestParam(required = false) String fileKey,
			@AuthenticationPrincipal User user) {

		insuranceAccessoryService.deleteFile(insuranceDocumentId, fileType, fileKey, user);
		return DefaultRes.build(null, "파일 삭제가 완료되었습니다.");
	}

	@PostMapping("/{insuranceDocumentId}/pdf")
	@Operation(summary = "보조기기 급여지급 청구 파일(지급 청구서, 표준계약서, 위임장) 생성", description = "보조기기 급여지급 청구에서 파일(PDF)이 없는 경우(fileKey = null) 새롭게 PDF를 생성합니다.")
	public ResponseEntity<InsuranceAccessoryDocumentRes> addDocumentFile(
		@PathVariable Long insuranceDocumentId,
		@Schema(description = "파일 타입", allowableValues = {"PAYMENT_CLAIM (지급청구서)",
			"STANDARD_CONTRACT (표준계약서)", "AUTHORIZATION(위임장)"})
		@Parameter(description = "생성할 파일 타입 (PAYMENT_CLAIM, STANDARD_CONTRACT, AUTHORIZATION)",
			example = "PAYMENT_CLAIM")
		@RequestParam InsuranceFileType fileType) throws JRException {

		InsuranceAccessoryDocumentRes response = insuranceAccessoryService.generateDocumentFile(
			insuranceDocumentId, fileType);

		return DefaultRes.build(response, "문서 파일이 생성되었습니다.");
	}

	@PatchMapping(value = "/{insuranceDocumentId}/payment-claim")
	@Operation(summary = "급여지급청구서 정보 업데이트",
		description = "보조기기 급여지급청구서의 상세 정보를 업데이트합니다. " +
			"기존 데이터가 있는 경우에만 업데이트를 수행합니다.")
	@PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
	public ResponseEntity<InsuranceAccessoryDocumentRes> updatePaymentClaim(
		@PathVariable Long insuranceDocumentId,
		@RequestBody PaymentClaimReq paymentClaimReq,
		@AuthenticationPrincipal User user) throws JRException {

        InsuranceAccessoryDocumentRes result = insuranceAccessoryService.updatePaymentClaim(
            insuranceDocumentId, paymentClaimReq, user);

        return DefaultRes.build(result);
	}

	@PatchMapping(value = "/{insuranceDocumentId}/standard-contract")
	@Operation(summary = "표준계약서 정보 업데이트",
		description = "보조기기 급여지급 청구 표준계약서의 상세 정보를 업데이트합니다. " +
			"기존 데이터가 있는 경우에만 업데이트를 수행합니다.")
	@PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
	public ResponseEntity<InsuranceAccessoryDocumentRes> updateStandardContract(
		@PathVariable Long insuranceDocumentId,
		@RequestBody StandardContractReq standardContractReq,
		@AuthenticationPrincipal User user) throws JRException {

        InsuranceAccessoryDocumentRes result = insuranceAccessoryService.updateStandardContract(
            insuranceDocumentId, standardContractReq, user);

        return DefaultRes.build(result);
	}

	@PatchMapping(value = "/{insuranceDocumentId}/authorization")
	@Operation(summary = "위임장 정보 업데이트",
		description = "보조기기 급여지급 청구 위임장의 상세 정보를 업데이트합니다. " +
			"기존 데이터가 있는 경우에만 업데이트를 수행합니다.")
	public ResponseEntity<InsuranceAccessoryDocumentRes> updateStandardContract(
		@PathVariable Long insuranceDocumentId,
		@RequestBody AuthorizationReq authorizationReq) throws JRException {

		InsuranceAccessoryDocumentRes result = insuranceAccessoryService.updateAuthorization(
			insuranceDocumentId,
			authorizationReq);

		return DefaultRes.build(result);
	}

	@PostMapping(value = "/{insuranceDocumentId}/sign", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "보조기기 급여 지급 청구 서명 등록",
		description = "보조기기 급여 지급 청구 작성에서 서명(파일)을 등록합니다.")
	public ResponseEntity<DefaultRes> addSign(
		@PathVariable Long insuranceDocumentId,
		@Schema(description = "서명 파일 타입을 지정합니다.", allowableValues = {
			"PAYMENT_CLAIM_RECIPIENT_SIGN (지급청구서 수급자 서명)",
			"PAYMENT_CLAIM_CLAIMANT_SIGN (지급청구서 청구인 서명)",
			"STANDARD_CONTRACT_RECIPIENT_SIGN (표준계약서 갑 서명)",
			"STANDARD_CONTRACT_SELLER_SIGN (표준계약서 을 서명)",
			"STANDARD_CONTRACT_DEPUTY_SIGN (표준계약서 병 서명)", "AUTHORIZATION_SIGN (위임장 서명)"})
		@RequestParam InsuranceFileType fileType,
		@RequestPart MultipartFile sign,
		@AuthenticationPrincipal User user) throws JRException {

		insuranceAccessoryService.saveSign(insuranceDocumentId, fileType, sign, user);

		return DefaultRes.build(null, "서명이 등록 되었습니다.");
	}

	/**
	 * 표준계약서 출력일 저장
	 */
	@PostMapping("/{insuranceDocumentId}/print/standard-contract")
	@Operation(summary = "표준계약서 출력일 저장", 
			description = "표준계약서 출력 시 출력일시를 기록")
	@PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
	public ResponseEntity<?> saveStandardContractPrintLog(
			@PathVariable Long insuranceDocumentId,
			@RequestParam Long saleId,
			@AuthenticationPrincipal User user) {
		
		insuranceAccessoryService.saveDocumentPrintLog(
			insuranceDocumentId.intValue(), 
			saleId,
			InsuranceDocumentPrintLog.DocumentType.STANDARD_CONTRACT,
			user
		);
		
		log.info("표준계약서 출력 - insuranceId: {}, user: {}", insuranceDocumentId, user.getName());
		
		return DefaultRes.build("표준계약서 출력일이 저장되었습니다.");
	}

	/**
	 * 지급청구서 출력일 저장
	 */
	@PostMapping("/{insuranceDocumentId}/print/payment-claim")
	@Operation(summary = "지급청구서 출력일 저장", 
			description = "지급청구서 출력 시 출력일시를 기록")
	@PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
	public ResponseEntity<?> savePaymentClaimPrintLog(
			@PathVariable Long insuranceDocumentId,
			@RequestParam Long saleId,
			@AuthenticationPrincipal User user) {
		
		insuranceAccessoryService.saveDocumentPrintLog(
			insuranceDocumentId.intValue(),
			saleId,
			InsuranceDocumentPrintLog.DocumentType.PAYMENT_CLAIM,
			user
		);
		
		log.info("지급청구서 출력 - insuranceId: {}, user: {}", insuranceDocumentId, user.getName());
		
		return DefaultRes.build("지급청구서 출력일이 저장되었습니다.");
	}
}
