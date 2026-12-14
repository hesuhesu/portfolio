package com.hanahearing.franchise.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.BankCode;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.FranchiseAligoInfo;
import com.hanahearing.domain.FranchiseBarobill;
import com.hanahearing.domain.FranchiseSttKey;
import com.hanahearing.domain.TransactionStatementBasic;
import com.hanahearing.domain.User;
import com.hanahearing.domain.UserFranchise;
import com.hanahearing.franchise.dto.AllUserListByFranchiseRes;
import com.hanahearing.franchise.dto.CreateHqUserReq;
import com.hanahearing.franchise.dto.FranchiseContractRes;
import com.hanahearing.franchise.dto.FranchisePointCashExchangeListRes;
import com.hanahearing.franchise.dto.FranchisePointCashExchangeSearchReq;
import com.hanahearing.franchise.dto.FranchiseListRes;
import com.hanahearing.franchise.dto.FranchiseReq;
import com.hanahearing.franchise.dto.FranchiseUserReq;
import com.hanahearing.franchise.dto.FranchiseUserRes;
import com.hanahearing.franchise.dto.UpdateFranchiseUserMainReq;
import com.hanahearing.franchise.dto.UserListByFranchiseRes;
import com.hanahearing.franchise.service.FranchiseService;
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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/franchise")
@Tag(name = "가맹점 관리", description = "가맹점 관리 API")
public class FranchiseController {

	private final FranchiseService franchiseService;


	@PostMapping
	@Operation(summary = "가맹점 등록")
	public ResponseEntity<Franchise> insertFranchise(@RequestBody FranchiseReq req) {

		Franchise created = franchiseService.insertFranchise(req);
		return DefaultRes.buildCreateMsg(created);
	}

	@PutMapping("/{franchiseId}")
	@Operation(summary = "가맹점 수정")
	public ResponseEntity<?> updateFranchise(
			@PathVariable int franchiseId,
			@RequestBody FranchiseReq req) {

		req.setFranchiseId(franchiseId);
		franchiseService.updateFranchise(req);
		return DefaultRes.buildUpdateMsg();
	}

	@PutMapping("/{franchiseId}/barobill")
	@Operation(summary = "가맹점 바로빌 정보 저장")
	public ResponseEntity<FranchiseBarobill> saveFranchiseBarobillData(
			@PathVariable int franchiseId,
			@RequestBody FranchiseBarobill req) {

		req.setFranchiseId(franchiseId);

		return DefaultRes.buildSaveMsg(franchiseService.saveFranchiseBarobillData(req));
	}

	@GetMapping("/{franchiseId}/barobill")
	@Operation(summary = "가맹점 바로빌 정보 조회")
	public ResponseEntity<FranchiseBarobill> getFranchiseBarobillData(
			@PathVariable int franchiseId) {

		return DefaultRes.build(franchiseService.getFranchiseBarobillData(franchiseId));
	}

	@GetMapping("/statement")
	@Operation(summary = "본사 명세서 정보 조회")
	public ResponseEntity<TransactionStatementBasic> getTransactionStatementBasicInfo() {

		return DefaultRes.build(franchiseService.getTransactionStatementBasicInfo());
	}

	@PostMapping("/statement")
	@Operation(summary = "본사 명세서 정보 수정")
	public ResponseEntity<TransactionStatementBasic> updateTransactionStatementBasicInfo(
			@RequestBody TransactionStatementBasic transactionStatementBasic
	) {

		return DefaultRes.buildSaveMsg(
				franchiseService.updateTransactionStatementBasicInfo(transactionStatementBasic));
	}


	@GetMapping("/{franchiseId}")
	@Operation(summary = "가맹점 상세")
	public ResponseEntity<Franchise> getFranchiseDetail(@PathVariable int franchiseId) {

		return DefaultRes.build(franchiseService.getFranchiseDetail(franchiseId));
	}

	@GetMapping("/{userId}/franchise")
	@Operation(summary = "유저의 가맹점 list")
	public ResponseEntity<List<UserFranchise>> getUserFranchiseList(@PathVariable int userId) {
		return DefaultRes.build(franchiseService.getUserFranchiseList(userId));
	}

	@GetMapping
	@Operation(summary = "가맹점 전체 목록")
	public ResponseEntity<List<FranchiseListRes>> getAllFranchiseList(
			@RequestParam(value = "showDisabled", required = false) Boolean showDisabled
	) {
		return DefaultRes.build(franchiseService.getAllFranchiseList(showDisabled));
	}

	@GetMapping("/{franchiseId}/users")
	@Operation(summary = "가맹점 유저 목록 조회")
	public ResponseEntity<UserListByFranchiseRes> getUserByFranchiseId(
			@PathVariable int franchiseId,
			@ParameterObject FranchiseUserReq req) {
		req.setFranchiseId(franchiseId);
		return DefaultRes.build(franchiseService.getUserByFranchiseId(req));
	}

	@PutMapping("/{franchiseId}/status")
	@Operation(summary = "가맹점 삭제 (활성/비활성 상태 변경)")
	public ResponseEntity<?> updateFranchiseStatus(
			@PathVariable int franchiseId,
			@RequestParam boolean isDeleted) {

		franchiseService.updateFranchiseStatus(franchiseId, isDeleted);
		return DefaultRes.buildUpdateMsg();
	}

	@PostMapping("/{franchiseId}/aligo")
	@Operation(summary = "가맹점 알리고 정보 등록/수정")
	public ResponseEntity<FranchiseAligoInfo> upsertFranchiseAligoInfo(
			@PathVariable Long franchiseId,
			@RequestBody FranchiseAligoInfo req) {

		return DefaultRes.buildSaveMsg(franchiseService.upsertFranchiseAligoInfo(req));
	}

	@GetMapping("/{franchiseId}/aligo")
	@Operation(summary = "가맹점 알리고 정보 등록/수정")
	public ResponseEntity<FranchiseAligoInfo> getFranchiseAligoInfo(
			@PathVariable Long franchiseId) {

		return DefaultRes.buildSaveMsg(franchiseService.getFranchiseAligoInfo(franchiseId));
	}

	@PostMapping("/{franchiseId}/stt-key")
	@Operation(summary = "가맹점 STT 키 등록/수정")
	public ResponseEntity<FranchiseSttKey> upsertFranchiseSttKey(
			@PathVariable Long franchiseId,
			@RequestBody FranchiseSttKey req) {
		req.setFranchiseId(franchiseId);
		return DefaultRes.buildSaveMsg(franchiseService.upsertFranchiseSttKey(req));
	}

	@GetMapping("/{franchiseId}/stt-key")
	@Operation(summary = "가맹점 STT 키 조회")
	public ResponseEntity<FranchiseSttKey> getFranchiseSttKey(
			@PathVariable Long franchiseId) {
		return DefaultRes.build(franchiseService.getFranchiseSttKey(franchiseId));
	}

	@GetMapping("/contract")
	@Operation(summary = "가맹점 계약서 관리 조회")
	public ResponseEntity<FranchiseContractRes> getFranchiseContractDate() {

		return DefaultRes.build(franchiseService.getFranchiseContractDate());
	}

	@GetMapping("/{franchiseId}/point-cash-exchanges")
	@Operation(summary = "포인트 환전 신청 목록 조회")
	public ResponseEntity<FranchisePointCashExchangeListRes> getPointCashExchangeList(
			@PathVariable int franchiseId,
			@RequestParam int year,
			@RequestParam int month) {

		FranchisePointCashExchangeSearchReq req = FranchisePointCashExchangeSearchReq.builder()
				.franchiseId(franchiseId)
				.year(year)
				.month(month)
				.build();
		return DefaultRes.build(franchiseService.getPointCashExchangeList(req));
	}

	@GetMapping("/{franchiseId}/point-cash-exchanges/excel")
	@Operation(summary = "포인트 환전 신청 목록 엑셀 다운로드")
	@PreAuthorize("@authValidator.validateFranchisePrintAuthority(#user, #franchiseId, \"EXCEL\")")
	public ResponseEntity<byte[]> downloadPointCashExchangeExcel(
			@PathVariable int franchiseId,
			@RequestParam int year,
			@RequestParam int month,
			@AuthenticationPrincipal User user) {
		try {
			FranchisePointCashExchangeSearchReq req = FranchisePointCashExchangeSearchReq.builder()
					.franchiseId(franchiseId)
					.year(year)
					.month(month)
					.build();
			byte[] excel = franchiseService.downloadPointCashExchangeExcel(req);
			String fileName = com.hanahearing.common.utils.ExcelUtils.generateExcelFileName("환전신청목록");
			return com.hanahearing.common.utils.ExcelUtils.createExcelResponse(excel, fileName);
		} catch (java.io.IOException e) {
			throw new RuntimeException("엑셀 생성 실패", e);
		}
	}

	@GetMapping("/{franchiseId}/allUsers")
	@Operation(summary = "가맹점 모든 유저 목록 조회(select-box or modal)")
	public ResponseEntity<List<AllUserListByFranchiseRes>> getAllUserByFranchiseId(
			@PathVariable int franchiseId) {

		return DefaultRes.build(franchiseService.getAllUserByFranchiseId(franchiseId));
	}

	@GetMapping("/bankCode")
	@Operation(summary = "은행 코드 select box 조회")
	public ResponseEntity<List<BankCode>> getBankCodeList() {

		return DefaultRes.build(franchiseService.getBankCodeList());
	}

	//	유저(계정) 관련

	@PostMapping("/user")
	@Operation(summary = "(본점)유저 등록")
	public ResponseEntity<?> createUser(@RequestBody CreateHqUserReq req) {

		franchiseService.createHqUser(req);
		return DefaultRes.buildSaveMsg();
	}

	@PostMapping("/user/main")
	@Operation(summary = "(본점)유저 대표자 설정")
	public ResponseEntity<?> updateUserMain(
			@AuthenticationPrincipal User actor,
			@RequestBody UpdateFranchiseUserMainReq req) {

		franchiseService.updateUserMain(req, actor);
		return DefaultRes.buildSaveMsg();
	}

	@PutMapping("/users/{userId}")
	@Operation(summary = "유저 정보 수정")
	public ResponseEntity<?> updateUser(@PathVariable int userId, @RequestBody FranchiseUserRes req) {
		franchiseService.updateUser(req);
		return DefaultRes.buildUpdateMsg();
	}

	@PutMapping("/users/{userId}/status")
	@Operation(summary = "유저 삭제 (활성/비활성 상태 변경)")
	public ResponseEntity<?> changeUserStatus(
			@PathVariable int userId,
			@RequestParam boolean isDeleted) {
		franchiseService.deleteUser(userId, isDeleted);
		return DefaultRes.buildUpdateMsg();
	}


}
