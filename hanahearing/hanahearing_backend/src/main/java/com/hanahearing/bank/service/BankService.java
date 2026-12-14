package com.hanahearing.bank.service;

import com.hanahearing.bank.dto.req.DepositRefundReq;
import com.hanahearing.bank.dto.req.EnrollBankReq;
import com.hanahearing.bank.dto.req.TransferBankReq;
import com.hanahearing.bank.mapper.BankMapper;
import com.hanahearing.common.utils.AESEncryptUtils;
import com.hanahearing.domain.Franchise;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.service.FranchiseService;
import jakarta.annotation.PostConstruct;
import java.util.Arrays;
import java.util.Map;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class BankService {

	@Value("${bank.client-id}")
	private String clientId;

	@Value("${bank.secret}")
	private String secret;

	@Value("${bank.uri}")
	private String uri;

	@Value("${bank.sub-channel}")
	private String subChannel;

	@Value("${bank.account-no}")
	private String accountNo;

	private final Environment env;

	private final BankMapper bankMapper;
	private final BankUtil bankUtil;
	private final FranchiseService franchiseService;
	private final AESEncryptUtils aesEncryptUtils;

	@PostConstruct
	public void init() {
		if (Arrays.asList(env.getActiveProfiles()).contains("prod")) {
			secret = aesEncryptUtils.decrypt(secret);
			clientId = aesEncryptUtils.decrypt(clientId);
		}
	}

	/**
	 * 반품 환불 - 계좌 거래
	 *
	 * @return 이체 조회고유번호 String
	 */
//	public String refundReturns(int targetFranchiseId, String transferAmount, String memo) {
//		System.out.println("[SHINHAN_BANK] ========== 반품 환불 신한은행 이체 시작 ==========");
//		System.out.println("[SHINHAN_BANK] 가맹점ID: " + targetFranchiseId + ", 이체금액: " + transferAmount + ", 메모: " + memo);
//
//		Franchise franchise = franchiseService.getFranchiseDetail(targetFranchiseId);
//		System.out.println("[SHINHAN_BANK] 가맹점 정보 조회 - 이름: " + franchise.getName() + ", 환불계좌: " + (franchise.getRefundBank() != null ? "설정됨" : "미설정"));
//
//		BankCode franchiseBank = franchiseService.getFranchiseBankCode(targetFranchiseId);
//		System.out.println("[SHINHAN_BANK] 가맹점 은행정보 조회 - 환불은행코드: " + franchiseBank.getRefundBankCode() + ", 환불은행명: " + franchiseBank.getRefundBankName());
//
//		// 입금계좌 등록
//		System.out.println("[SHINHAN_BANK] Step 1: 신한은행 수취인 계좌 등록 시작");
//		try {
//			Map enrollResult = bankUtil.enrollBankAccount(franchiseBank.getRefundBankCode(),
//					franchise.getRefundBank(), "하나히어링 " + franchise.getCenterName());
//			System.out.println("[SHINHAN_BANK] Step 1: 수취인 계좌 등록 완료");
//		} catch (Exception e) {
//			System.out.println("[SHINHAN_BANK] Step 1: 수취인 계좌 등록 실패");
//			e.printStackTrace();
//			throw e;
//		}
//
//		// 입금
//		System.out.println("[SHINHAN_BANK] Step 2: 신한은행 실제 이체 시작");
//		TransferBankReq transferBankReq = TransferBankReq.builder()
//				.inBankCode(franchiseBank.getRefundBankCode())
//				.inAccountNo(franchise.getRefundBank())
//				.transferAmount(transferAmount)
//				.outMemo(memo)
//				.inMemo(memo)
//				.build();
//
//		Map result = null;
//		try {
//			result = bankUtil.transferBank(transferBankReq);
//			System.out.println("[SHINHAN_BANK] Step 2: 실제 이체 완료");
//		} catch (Exception e) {
//			System.out.println("[SHINHAN_BANK] Step 2: 실제 이체 실패");
//			e.printStackTrace();
//			throw e;
//		}
//
//		if (result == null) {
//			System.out.println("[SHINHAN_BANK] 신한은행 이체 결과가 null");
//			throw new CommonException(ExceptionCode.RETURNS_FAILED_BANK_TRANSFER_NO_RESPONSE);
//		}
//
//		// 조회고유번호 추출
//		Map dataBody = (Map) result.get("dataBody");
//		String bankTransferInquiryCode = (String) dataBody.get("조회고유번호");
//		System.out.println("[SHINHAN_BANK] 이체 조회고유번호 추출: " + (bankTransferInquiryCode != null ? bankTransferInquiryCode : "null"));
//
//		if (bankTransferInquiryCode == null) {
//			System.out.println("[SHINHAN_BANK] 이체 응답에서 조회고유번호 없음");
//			throw new CommonException(ExceptionCode.RETURNS_FAILED_BANK_TRANSFER_GENERATE_INQUIRY_CODE);
//		}
//
//		System.out.println("[SHINHAN_BANK] ========== 반품 환불 신한은행 이체 성공 ==========");
//		return bankTransferInquiryCode;
//	}

	/**
	 * 예치금 환불
	 *
	 * @return 이체 조회고유번호 String
	 */
	public String depositRefund(DepositRefundReq req) {
		Integer franchiseId = req.getFranchiseId();
		String transferAmount = req.getTransferAmount();

		log.info("[SHINHAN_BANK] ========== 예치금 환불 신한은행 이체 시작 ==========");

		Franchise franchise = franchiseService.getFranchiseDetail(franchiseId);
		log.info("[SHINHAN_BANK] 가맹점 ID: " + franchiseId + ", 가맹점명: " + franchise.getCenterName()
				+ ", 이체금액: " + transferAmount);

		// 환불 계좌 정보 없으면 에러
		if (Objects.isNull(franchise.getRefundBank())
				|| Objects.isNull(franchise.getRefundBankCode())
				|| franchise.getRefundBank().trim().isEmpty()
				|| franchise.getRefundBankCode().trim().isEmpty()
		) {
			throw new CommonException(ExceptionCode.BANK_FAILED_NO_REFUND_ACCOUNT);
		}

		// 입금계좌 등록
		System.out.println("[SHINHAN_BANK] Step 1: 신한은행 수취인 계좌 등록 시작");
		try {
			EnrollBankReq enrollBankReq = EnrollBankReq.builder()
					.targetBankCode(franchise.getRefundBankCode())
					.targetAccountNo(franchise.getRefundBank())
					.targetAccountAlias("하나히어링 " + franchise.getCenterName())
					.build();

			Map enrollResult = bankUtil.enrollBankAccount(enrollBankReq);

			System.out.println("[SHINHAN_BANK] Step 1: 수취인 계좌 등록 완료");
		} catch (Exception e) {
			System.out.println("[SHINHAN_BANK] Step 1: 수취인 계좌 등록 실패");
			e.printStackTrace();
			throw e;
		}

		// 입금
		System.out.println("[SHINHAN_BANK] Step 2: 신한은행 실제 이체 시작");
		TransferBankReq transferBankReq = TransferBankReq.builder()
				.inBankCode(franchise.getRefundBankCode())
				.inAccountNo(franchise.getRefundBank())
				.transferAmount(transferAmount)
				.outMemo("하나히어링 예치금 환불" + String.format("[%s]", franchise.getCenterName()))
				.inMemo("하나히어링 예치금 환불" + String.format("[%s]", franchise.getCenterName()))
				.build();

		Map result = null;
		try {
			result = bankUtil.transferBank(transferBankReq);
			System.out.println("[SHINHAN_BANK] Step 2: 실제 이체 완료");
		} catch (Exception e) {
			System.out.println("[SHINHAN_BANK] Step 2: 실제 이체 실패");
			e.printStackTrace();
			throw e;
		}

		if (result == null) {
			System.out.println("[SHINHAN_BANK] 신한은행 이체 결과가 null");
			throw new CommonException(ExceptionCode.RETURNS_FAILED_BANK_TRANSFER_NO_RESPONSE);
		}

		// 조회고유번호 추출
		Map dataBody = (Map) result.get("dataBody");
		String bankTransferInquiryCode = (String) dataBody.get("조회고유번호");
		System.out.println(
				"[SHINHAN_BANK] 이체 조회고유번호 추출: " + (bankTransferInquiryCode != null ? bankTransferInquiryCode
						: "null"));

		if (bankTransferInquiryCode == null) {
			System.out.println("[SHINHAN_BANK] 이체 응답에서 조회고유번호 없음");
			throw new CommonException(ExceptionCode.RETURNS_FAILED_BANK_TRANSFER_GENERATE_INQUIRY_CODE);
		}

		System.out.println("[SHINHAN_BANK] ========== 반품 환불 신한은행 이체 성공 ==========");
		return bankTransferInquiryCode;
	}
}
