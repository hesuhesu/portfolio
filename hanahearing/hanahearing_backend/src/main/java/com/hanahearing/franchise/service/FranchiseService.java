package com.hanahearing.franchise.service;


import com.hanahearing.account.deposit.mapper.DepositMapper;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.domain.BankCode;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.FranchiseAligoInfo;
import com.hanahearing.domain.FranchiseBarobill;
import com.hanahearing.domain.FranchiseSttKey;
import com.hanahearing.domain.TransactionStatementBasic;
import com.hanahearing.domain.User;
import com.hanahearing.domain.UserFranchise;
import com.hanahearing.domain.UserManufacturer;
import com.hanahearing.domain.enums.SmsTemplateDefault;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.DuplicateDataException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.dto.AllUserListByFranchiseRes;
import com.hanahearing.franchise.dto.CreateHqUserReq;
import com.hanahearing.franchise.dto.FranchiseContractInfo;
import com.hanahearing.franchise.dto.FranchiseContractRes;
import com.hanahearing.franchise.dto.FranchisePointCashExchangeInfo;
import com.hanahearing.franchise.dto.FranchisePointCashExchangeListRes;
import com.hanahearing.franchise.dto.FranchisePointCashExchangeSearchReq;
import com.hanahearing.franchise.dto.FranchiseListRes;
import com.hanahearing.franchise.dto.FranchiseReq;
import com.hanahearing.franchise.dto.FranchiseUserReq;
import com.hanahearing.franchise.dto.FranchiseUserRes;
import com.hanahearing.franchise.dto.SmsTemplateUpsert;
import com.hanahearing.franchise.dto.UpdateFranchiseUserMainReq;
import com.hanahearing.franchise.dto.UserListByFranchiseRes;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.franchiseprintauthority.dto.request.EditFranchisePrintAuthorityReq;
import com.hanahearing.franchiseprintauthority.dto.response.GetFranchisePrintAuthorityRes;
import com.hanahearing.franchiseprintauthority.service.FranchisePrintAuthorityService;
import com.hanahearing.taxinvoice.mapper.TaxInvoiceMapper;
import com.hanahearing.tradestatement.mapper.TradeStatementMapper;
import com.hanahearing.user.mapper.UserManufacturerMapper;
import com.hanahearing.user.mapper.UserMapper;
import java.time.Instant;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class FranchiseService {

	private static final String FRANCHISE_USER_DEFAULT_ORDER =
			"u.role, " + ListSortUtils.textOrderBy("u.name", true);

	private final FranchiseMapper franchiseMapper;
	private final TaxInvoiceMapper taxInvoiceMapper;
	private final DepositMapper depositMapper;
	private final TradeStatementMapper tradeStatementMapper;
	private final PasswordEncoder passwordEncoder;
	private final UserMapper userMapper;
	private final UserManufacturerMapper userManufacturerMapper;
	private final FranchisePrintAuthorityService franchisePrintAuthorityService;

	// 가맹점 등록
	public Franchise insertFranchise(FranchiseReq req) {

		validateFranchiseBank(req.getFranchiseBank(), null);
		validateRegistrationNumber(req.getRegistrationNumber(), null);

		Franchise franchise = toFranchise(req);

		franchiseMapper.insertFranchise(franchise);

		int franchiseId = franchise.getFranchiseId();

		// 인쇄 권한 편집
		if (req.getAuthorityList() != null) {
			EditFranchisePrintAuthorityReq editFranchisePrintAuthorityReq
					= EditFranchisePrintAuthorityReq.builder()
					.franchiseId(Long.valueOf(franchiseId))
					.authorityList(req.getAuthorityList())
					.build();

			franchisePrintAuthorityService.editFranchisePrintAuthority(editFranchisePrintAuthorityReq);
		}

//		예치금 balance 생성
		depositMapper.upsertDepositBalance(franchiseId, 0L);

		// 바로빌 연동 정보: 기존 1건 복사
		franchiseMapper.insertFranchiseBarobillFromFirst(franchiseId);

//		sms template 생성
		initDefaultTemplates(franchiseId);

		return franchiseMapper.getFranchiseDetail(franchiseId);

	}

	//	가맹점 수정
	public void updateFranchise(FranchiseReq req) {

		validateFranchiseBank(req.getFranchiseBank(), req.getFranchiseId());
		validateRegistrationNumber(req.getRegistrationNumber(), null);

		Franchise franchise = toFranchise(req);
		franchiseMapper.updateFranchise(franchise);

		// 인쇄 권한 편집
		if (req.getAuthorityList() != null) {
			EditFranchisePrintAuthorityReq editFranchisePrintAuthorityReq
					= EditFranchisePrintAuthorityReq.builder()
					.franchiseId(Long.valueOf(req.getFranchiseId()))
					.authorityList(req.getAuthorityList())
					.build();

			franchisePrintAuthorityService.editFranchisePrintAuthority(editFranchisePrintAuthorityReq);
		}
	}

	// 가맹점 상세 정보 조회
	public Franchise getFranchiseDetail(int franchiseId) {

		Franchise franchise = franchiseMapper.getFranchiseDetail(franchiseId);

		// 인쇄 권한 조회
		GetFranchisePrintAuthorityRes getFranchisePrintAuthorityRes
				= franchisePrintAuthorityService.getFranchisePrintAuthority(Long.valueOf(franchiseId));

		franchise.setAuthorityList(getFranchisePrintAuthorityRes.getAuthorityList());

		return franchise;
	}

	//	가맹점 SMS 기본 문구
	public void initDefaultTemplates(int franchiseId) {
		List<SmsTemplateUpsert> list = Arrays.stream(SmsTemplateDefault.values())
				.map(v -> SmsTemplateUpsert.builder()
						.smsType(v.getSmsType())
						.title(v.getDefaultTitle())
						.content(v.getDefaultContent())
						.franchiseId(franchiseId)
						.isEnable(Boolean.FALSE) // 초기값 정책: 전부 비활성.
						.build())
				.toList();

		franchiseMapper.upsertTemplates(list);
	}

	public BankCode getFranchiseBankCode(int franchiseId) {

		return franchiseMapper.getFranchiseBankCode(franchiseId);
	}

	public List<BankCode> getBankCodeList() {

		return franchiseMapper.getBankCodeList();
	}


	/** 가맹 직원 목록 sortBy → SQL (mainFlag는 franchiseId!=0 일 때만) */
	private String resolveFranchiseUserOrderBy(FranchiseUserReq req) {
		Map<String, String> whitelist = new HashMap<>();
		whitelist.put("loginId", ListSortUtils.text("u.login_id"));
		whitelist.put("name", ListSortUtils.text("u.name"));
		whitelist.put("mobilePhone", ListSortUtils.text("u.mobile_phone"));
		whitelist.put("role", "u.role");
		whitelist.put("isDeleted", "u.is_deleted");
		if (req.getFranchiseId() != 0) {
			whitelist.put("mainFlag", "uf.main_flag");
		}
		return ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				whitelist,
				FRANCHISE_USER_DEFAULT_ORDER);
	}

	// 가맹점별 유저 list / Detail
	public UserListByFranchiseRes getUserByFranchiseId(FranchiseUserReq req) {
		req.setOrderBy(resolveFranchiseUserOrderBy(req));

		List<FranchiseUserRes> list = franchiseMapper.getUserByFranchiseId(req);

		for (FranchiseUserRes franchiseUserRes : list) {

			int userId = franchiseUserRes.getUserId();

			// 가맹점 정보 조회
			List<UserFranchise> userFranchiseList = franchiseMapper.getUserFranchise(userId);

			franchiseUserRes.setUserFranchiseList(userFranchiseList);

			// ⭐ 제조사 정보 조회 추가
			List<UserManufacturer> manufacturers = userManufacturerMapper.selectManufacturersByUserId(
					userId);
			List<Integer> manufacturerIds = manufacturers.stream()
					.map(UserManufacturer::getManufacturerId)
					.collect(Collectors.toList());
			franchiseUserRes.setManufacturerIds(manufacturerIds);

		}

		int totalCount = franchiseMapper.getUserByFranchiseIdCount(req);

		UserListByFranchiseRes result = new UserListByFranchiseRes();

		result.setList(list);
		result.setTotalCount(totalCount);

		return result;

	}

	public List<AllUserListByFranchiseRes> getAllUserByFranchiseId(int franchiseId) {

		return franchiseMapper.getAllUserByFranchiseId(franchiseId);
	}

	// 가맹점 전체 목록
	public List<FranchiseListRes> getAllFranchiseList(Boolean showDisabled) {

		return franchiseMapper.getAllFranchiseList(showDisabled);
	}

	//	가맹점 삭제
	public void updateFranchiseStatus(int franchiseId, boolean isDeleted) {

		franchiseMapper.updateFranchiseStatus(franchiseId, isDeleted);
	}

	//	가맹점 알리고 계정 등록/수정
	public FranchiseAligoInfo upsertFranchiseAligoInfo(FranchiseAligoInfo req) {

		franchiseMapper.upsertFranchiseAligoInfo(req);

		return franchiseMapper.getFranchiseAligoInfo(req.getFranchiseId());

	}

	public FranchiseAligoInfo getFranchiseAligoInfo(Long franchiseId) {

		return franchiseMapper.getFranchiseAligoInfo(franchiseId);

	}

	/** 가맹점 STT/LLM API 키 등록·수정 */
	public FranchiseSttKey upsertFranchiseSttKey(FranchiseSttKey req) {
		franchiseMapper.upsertFranchiseSttKey(req);
		return franchiseMapper.getFranchiseSttKey(req.getFranchiseId());
	}

	public FranchiseSttKey getFranchiseSttKey(Long franchiseId) {
		return franchiseMapper.getFranchiseSttKey(franchiseId);
	}

	public FranchiseBarobill saveFranchiseBarobillData(FranchiseBarobill req) {

		// 사업자번호 형식 검사 (예: 123-45-67890)
		if (req.getBarobillCorpNum() == null || !req.getBarobillCorpNum()
				.matches("^\\d{3}-\\d{2}-\\d{5}$")) {
			throw new CommonException(ExceptionCode.INVALID_CORP_NUM);
		}

		// 인증키 UUID 형식 검사 (예: 815D5995-A832-4C23-AAD2-3FABEFB7B62E)
		if (req.getBarobillCertKey() == null ||
				!req.getBarobillCertKey().matches("^[A-Fa-f0-9]{8}-([A-Fa-f0-9]{4}-){3}[A-Fa-f0-9]{12}$")) {
			throw new CommonException(ExceptionCode.INVALID_CERT_KEY);
		}

		franchiseMapper.saveFranchiseBarobillData(req);

		return taxInvoiceMapper.getBrobillInfoFromFranchise(req.getFranchiseId());

	}

	public FranchiseBarobill getFranchiseBarobillData(int franchiseId) {

		return taxInvoiceMapper.getBrobillInfoFromFranchise(franchiseId);
	}

	public TransactionStatementBasic getTransactionStatementBasicInfo() {

		return tradeStatementMapper.getTransactionStatementBasicInfo();
	}

	public TransactionStatementBasic updateTransactionStatementBasicInfo(
			TransactionStatementBasic transactionStatementBasic) {

		franchiseMapper.updateTransactionStatementBasic(transactionStatementBasic);

		return tradeStatementMapper.getTransactionStatementBasicInfo();
	}

//	계약 만기 조회

	public FranchiseContractRes getFranchiseContractDate() {

		FranchiseContractRes result = new FranchiseContractRes();

		List<FranchiseContractInfo> list = franchiseMapper.getFranchiseContractDate();

		int totalCount = franchiseMapper.getFranchiseContractDateCount();

		result.setList(list);
		result.setTotalCount(totalCount);

		return result;


	}

	/** 포인트 환전 신청 목록 — 좌측 가맹점(0=전체) + 년/월 필터 */
	public FranchisePointCashExchangeListRes getPointCashExchangeList(
			FranchisePointCashExchangeSearchReq req) {
		FranchisePointCashExchangeListRes result = new FranchisePointCashExchangeListRes();
		List<FranchisePointCashExchangeInfo> list =
				franchiseMapper.getPointCashExchangeList(req);
		int totalCount = franchiseMapper.getPointCashExchangeListCount(req);
		result.setList(list);
		result.setTotalCount(totalCount);
		return result;
	}

	/** 포인트 환전 신청 목록 엑셀 다운로드 */
	@Transactional(readOnly = true)
	public byte[] downloadPointCashExchangeExcel(FranchisePointCashExchangeSearchReq req)
			throws java.io.IOException {
		List<FranchisePointCashExchangeInfo> list =
				franchiseMapper.getPointCashExchangeList(req);

		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
		String[] headers = {
				"순번", "신청일시", "가맹점", "고객명", "환전 포인트", "은행", "예금주", "계좌번호", "상태"
		};

		com.hanahearing.common.utils.ExcelUtils.ExcelBuilder builder =
				com.hanahearing.common.utils.ExcelUtils.createExcelBuilder("환전신청목록");
		builder.createHeaders(headers);

		int rowNum = 1;
		for (FranchisePointCashExchangeInfo item : list) {
			Object[] rowData = {
					rowNum++,
					item.getRequestedAt() != null ? item.getRequestedAt().format(formatter) : "",
					item.getCenterName(),
					item.getCustomerName(),
					item.getExchangePoints(),
					item.getBank(),
					item.getAccountName(),
					item.getAccountNumber(),
					resolvePointCashExchangeStatusLabel(item.getStatus())
			};
			builder.addDataRow(rowData);
		}

		return builder.autoSizeColumns().build();
	}

	private String resolvePointCashExchangeStatusLabel(String status) {
		if ("REQUESTED".equals(status)) {
			return "신청";
		}
		return status != null ? status : "";
	}

//	유저의 가맹점 list

	public List<UserFranchise> getUserFranchiseList(int userId) {
		boolean has9999 = franchiseMapper.existsUserFranchise9999(userId);
		if (has9999) {
			return franchiseMapper.getAllFranchiseListFor9999();
		} else {
			return franchiseMapper.getUserFranchise(userId);
		}
	}

//	유저 정보

	public void createHqUser(CreateHqUserReq request) {

		// 제조사용인 경우 제조사 ID 필수 검증
		if ("4".equals(request.getRole()) && (request.getManufacturerIds() == null
				|| request.getManufacturerIds().isEmpty())) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}

		if (userMapper.existsByLoginId(request.getLoginId())) {
			throw new DuplicateDataException("로그인 아이디가");
		}
		if (StringUtils.hasText(request.getEmail()) && userMapper.existsByEmail(request.getEmail())) {
			throw new DuplicateDataException("이메일이");
		}

		String encodedPassword = passwordEncoder.encode(request.getPassword());

		User user = User.builder()
				.loginId(request.getLoginId())
				.password(encodedPassword)
				.name(request.getName())
				.mobilePhone(request.getMobilePhone())
				.email(request.getEmail())
				.registeredAt(LocalDate.now())
				.role(request.getRole())
				.updatedAt(LocalDate.now())
				.isDeleted(false)
				.status("A")
				.manufacturerIds(request.getManufacturerIds())
				.build();

		userMapper.insertUser(user);

		userMapper.insertUserFranchiseMapping(user.getUserId(), 9999);

		// ✅ 제조사 매핑 저장 (role='4'인 경우)
		if (request.getManufacturerIds() != null && !request.getManufacturerIds().isEmpty()) {
			userManufacturerMapper.insertUserManufacturers(user.getUserId(),
					request.getManufacturerIds());
		}

		// 약관동의는 해당 계정이 로그인하면 하도록 변경
	}

	@Transactional
	public void updateUserMain(UpdateFranchiseUserMainReq req, User actor) {
		franchiseMapper.updateUserMainExclude(req);
		Integer result = franchiseMapper.updateUserMain(req);

		if (result != 1) {
			throw new CommonException(ExceptionCode.FRANCHISE_FAILED_UPDATE_USER_MAIN);
		}

		String loginId =
				actor != null && StringUtils.hasText(actor.getLoginId()) ? actor.getLoginId() : "-";
		log.info(
				"[user_franchise.main_flag] 대표 변경 loginId={} 시각={} franchiseId={} 대상userId={}",
				loginId,
				Instant.now(),
				req.getFranchiseId(),
				req.getUserId());
	}

	public void updateUser(FranchiseUserRes req) {
		List<UserFranchise> userFranchiseList = franchiseMapper.getUserFranchise(req.getUserId());
		List<Integer> mainUserFranchiseList = userFranchiseList.stream().filter(
						x -> Optional.ofNullable(x.getMainFlag()).orElse(false)).map(UserFranchise::getFranchiseId)
				.toList();

		// 1. 먼저 해당 유저의 기존 user_franchise를 모두 삭제
		franchiseMapper.deleteUserFranchiseByUserId(req.getUserId());

		// 2. 현재 요청 리스트를 모두 insert (ON CONFLICT로 update 가능)
		List<UserFranchise> list = req.getUserFranchiseList();
		for (UserFranchise userFranchise : list) {
			if (mainUserFranchiseList.stream()
					.anyMatch(x -> Objects.equals(userFranchise.getFranchiseId(), x))) {
				userFranchise.setMainFlag(true);
			}

			franchiseMapper.saveUserFranchise(userFranchise);
		}

		// 3. 사용자 정보 업데이트
		franchiseMapper.updateUser(req);

		// 4. ⭐ 제조사 매핑 갱신 (diff 방식 - 변경된 것만 처리)
		if (req.getManufacturerIds() != null) {
			// 기존 제조사 목록 조회
			List<UserManufacturer> existingManufacturers = userManufacturerMapper.selectManufacturersByUserId(
					req.getUserId());
			List<Integer> existingIds = existingManufacturers.stream()
					.map(UserManufacturer::getManufacturerId)
					.collect(Collectors.toList());

			// 추가할 제조사 (새 요청에는 있는데 기존에 없는 것)
			List<Integer> toAdd = req.getManufacturerIds().stream()
					.filter(id -> !existingIds.contains(id))
					.collect(Collectors.toList());

			// 삭제할 제조사 (기존에는 있는데 새 요청에 없는 것)
			List<Integer> toDelete = existingIds.stream()
					.filter(id -> !req.getManufacturerIds().contains(id))
					.collect(Collectors.toList());

			// DB에 반영: 변경사항이 있을 때만
			if (!toDelete.isEmpty() || !toAdd.isEmpty()) {
				// 전체 삭제 후 새로운 목록으로 재설정
				userManufacturerMapper.deleteByUserId(req.getUserId());
				if (!req.getManufacturerIds().isEmpty()) {
					userManufacturerMapper.insertUserManufacturers(req.getUserId(), req.getManufacturerIds());
				}
			}
		}
	}

	//	유저 삭제(활성/비활성)
	public void deleteUser(int userId, boolean isDeleted) {

		franchiseMapper.deleteUser(userId, isDeleted);
	}

	public Franchise toFranchise(FranchiseReq req) {

		String rawRegNo = req.getRegistrationNumber();
		String normalized = rawRegNo == null ? null : rawRegNo.replaceAll("-", "");

		// ###-##-##### 형태로 변환
		String formattedRegistrationNumber = null;
		if (normalized != null && normalized.length() == 10) {
			formattedRegistrationNumber = normalized.substring(0, 3) + "-"
					+ normalized.substring(3, 5) + "-"
					+ normalized.substring(5);
		}

		return Franchise.builder()
				.franchiseId(req.getFranchiseId())
				.centerName(req.getCenterName())
				.documentCenterName(req.getDocumentCenterName())
				.franchiseCode(req.getFranchiseCode())
				.remark(req.getRemark())
				.name(req.getName())
				.phone(req.getPhone())
				.franchiseTel(req.getFranchiseTel())
				.email(req.getEmail())
				.contractStatus(req.getContractStatus())
				.contractDate(req.getContractDate())
				.registrationNumber(formattedRegistrationNumber)
				.birthDate(req.getBirthDate())
				.zipcode(req.getZipcode())
				.address1(req.getAddress1())
				.address2(req.getAddress2())
				.contractOpenDate(req.getContractOpenDate())
				.contractWritableDate(req.getContractWritableDate())
				.infoOpenDate(req.getInfoOpenDate())
				.currentStatusOpenDate(req.getCurrentStatusOpenDate())

				.adFee(req.getAdFee())
				.adFeeRegDate(req.getAdFeeRegDate())
				.adFeeEndDate(req.getAdFeeEndDate())

				.royaltyFee(req.getRoyaltyFee())
				.royaltyFeeRegDate(req.getRoyaltyFeeRegDate())
				.royaltyFeeEndDate(req.getRoyaltyFeeEndDate())

				.erpFee(req.getErpFee())
				.erpFeeRegDate(req.getErpFeeRegDate())
				.erpFeeEndDate(req.getErpFeeEndDate())

				.etcFee(req.getEtcFee())
				.etcFeeRegDate(req.getEtcFeeRegDate())
				.etcFeeEndDate(req.getEtcFeeEndDate())

				.cmsRegisteredDate(req.getCmsRegisteredDate())
				.certificate1(req.getCertificate1())
				.certificate2(req.getCertificate2())
				.license1(req.getLicense1())
				.license2(req.getLicense2())

				.repairPayment(req.getRepairPayment())
				.repairDelivery(req.getRepairDelivery())
				.repairTraining(req.getRepairTraining())
				.boothPayment(req.getBoothPayment())
				.boothDelivery(req.getBoothDelivery())

				.contractDeposit(req.getContractDeposit())
				.soundproofBoothFee(req.getSoundproofBoothFee())
				.speaker360Fee(req.getSpeaker360Fee())
				.scanner3dFee(req.getScanner3dFee())
				.drawing3dFee(req.getDrawing3dFee())
				.hearingTesterFee(req.getHearingTesterFee())
				.hiproAirlinkFee(req.getHiproAirlinkFee())
				.franchiseBank(req.getFranchiseBank())
				.bankCode(req.getBankCode())
				.refundBank(req.getRefundBank())
				.refundBankCode(req.getRefundBankCode())
				.isDeleted(req.isDeleted())

				.hearingAidRoyaltyAccept(req.getHearingAidRoyaltyAccept())
				.hearingAidRoyalty(req.getHearingAidRoyalty())

				.catId(req.getCatId())
				.franchiseBrand(req.getFranchiseBrand())

				.build();
	}

	private void validateFranchiseBank(String franchiseBank, Integer excludeFranchiseId) {
		if (franchiseBank == null || franchiseBank.trim().isEmpty()) {
			throw new CommonException(ExceptionCode.NO_FRANCHISE_BANK_DATA);
		}
		if (!franchiseBank.matches("\\d+")) {
			throw new CommonException(ExceptionCode.INVALID_BANK_DATA);
		}

		if (franchiseMapper.existsFranchiseBank(franchiseBank, excludeFranchiseId)) {
			throw new CommonException(ExceptionCode.DUPLICATE_BANK_DATA);
		}
	}

	private void validateRegistrationNumber(String registrationNumber, Integer franchiseId) {
		if (registrationNumber == null || registrationNumber.isBlank()) {
			throw new CommonException(ExceptionCode.INVALID_CORP_NUM);
		}

		// 하이픈 제거
		String normalized = registrationNumber.replaceAll("-", "");

		// 숫자만 10자리 or 12자리인지 확인 (보통 10자리)
		if (!normalized.matches("\\d{10}")) {
			throw new CommonException(ExceptionCode.INVALID_CORP_NUM);
		}

	}


}
