package com.hanahearing.account.deposit.service;

import com.hanahearing.account.deposit.dto.DepositDetailData;
import com.hanahearing.account.deposit.dto.DepositListData;
import com.hanahearing.account.deposit.dto.DepositRemarkRequest;
import com.hanahearing.account.deposit.dto.DepositResponse;
import com.hanahearing.account.deposit.dto.DepositSpendRequest;
import com.hanahearing.account.deposit.mapper.DepositMapper;
import com.hanahearing.account.postpaid.mapper.PostpaidMapper;
import com.hanahearing.bank.dto.req.DepositRefundReq;
import com.hanahearing.bank.dto.res.RefundDepositRes;
import com.hanahearing.bank.service.BankService;
import com.hanahearing.domain.DepositTransaction;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.HqInvoice;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.hqinvoice.mapper.HqInvoiceMapper;
import com.hanahearing.orders.dto.FindOrdersItemByOrdersData;
import com.hanahearing.orders.dto.GetOrdersData;
import com.hanahearing.orders.mapper.OrdersMapper;
import java.text.DecimalFormat;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.CollectionUtils;

@Slf4j
@Service
@RequiredArgsConstructor
public class DepositService {

	private final DepositMapper depositMapper;
	private final PostpaidMapper postpaidMapper;
	private final OrdersMapper ordersMapper;
	private final HqInvoiceMapper hqInvoiceMapper;
	private final FranchiseMapper franchiseMapper;
	private final BankService bankService;

	private static final Map<String, String> DEPOSIT_LIST_SORT = Map.of(
			"occurredAt", "t.occurred_at",
			"franchiseName", ListSortUtils.text("f.center_name"),
			"type", "t.type",
			"amount", "t.amount",
			"balance", "t.balance",
			"name", ListSortUtils.text("COALESCE(u.name, t.\"name\")"),
			"depositTransactionId", "t.deposit_transaction_id",
			"remarks", ListSortUtils.text("t.remarks"));

	private static String resolveDepositOrderBy(String sortBy, String sortDir) {
		return ListSortUtils.resolveOrderBy(
				sortBy, sortDir, DEPOSIT_LIST_SORT, "t.occurred_at DESC");
	}

	// 1. 예치금 사용 - 잔액 갱신 - 출금 내역 저장
	@Transactional
	public Long spendDeposit(DepositSpendRequest request) {

		// 1. 현재 잔액 SELECT FOR UPDATE
		Long currentBalance = depositMapper.findDepositBalance(request.getFranchiseId());

		if (currentBalance == null || currentBalance < request.getAmount()) {
			throw new CommonException(ExceptionCode.INSUFFICIENT_BALANCE);
		}

		Long newBalance = currentBalance - request.getAmount();

		// 2. 잔액 업데이트
		depositMapper.upsertDepositBalance(request.getFranchiseId(), newBalance);

		// 3. 거래 이력 insert (당시 잔액 포함)
		DepositTransaction tx = fromDTO(request);
		tx.setBalance(newBalance);
		depositMapper.insertDepositTransaction(tx);

		return tx.getDepositTransactionId();

	}

	// 반품 환불 - 예치금 입금
	@Transactional
	public Long addRefundDeposit(Integer franchiseId, Long amount, Integer userId, Long returnsId) {
		// 1. 현재 잔액 조회
		Long currentBalance = depositMapper.findDepositBalance(franchiseId);
		if (currentBalance == null) {
			currentBalance = 0L;
		}

		Long newBalance = currentBalance + amount;

		// 2. 잔액 업데이트
		depositMapper.upsertDepositBalance(franchiseId, newBalance);

		// 3. 거래 이력 insert
		DepositTransaction tx = DepositTransaction.builder()
				.franchiseId(franchiseId)
				.type("REFUND")
				.amount(amount)
				.balance(newBalance)
				.userId(userId)
				.refTableName("returns")
				.refTablePk(String.valueOf(returnsId))
				.build();
		depositMapper.insertDepositTransaction(tx);

		return tx.getDepositTransactionId();
	}

	// 2. 입출금 내역 필터 조회
	public DepositResponse findDepositHistoryFiltered(Integer franchiseId, String type,
			LocalDate startDate, LocalDate endDate, int page, int size,
			String sortBy, String sortDir) {
		int offset = (page - 1) * size;
		String orderBy = resolveDepositOrderBy(sortBy, sortDir);
		Long count = depositMapper.countDepositList(franchiseId, type, startDate, endDate);
		List<DepositListData> list = depositMapper.findDepositHistoryFiltered(franchiseId, type,
				startDate, endDate, size, offset, false, orderBy);
		String sum = depositMapper.findSumDepositHistoryFiltered(franchiseId, type, startDate, endDate);
		return new DepositResponse(count, list, sum);
	}

	// 3. 예치금 잔액 조회
	@Transactional
	public Long getDepositBalance(Integer franchiseId) {
		Long balance = depositMapper.findDepositBalance(franchiseId);

		// 잔액이 null이면 franchise 존재 여부 확인 후 초기 레코드 생성
		if (balance == null) {
			Franchise franchise = franchiseMapper.getFranchiseDetail(franchiseId);
			if (franchise != null) {
				// deposit 초기 레코드 생성 (잔액 0)
				depositMapper.upsertDepositBalance(franchiseId, 0L);
				balance = 0L;
			}
		}

		return balance;
	}

	// 4. 예치금 내역 상세 조회
	public List<DepositDetailData> getDepositDetail(Long depositTransactionId) {

		// 1) 거래 내역 조회
		DepositTransaction dp = depositMapper.findDepositDetail(depositTransactionId);
		if (dp == null) {
			throw new CommonException(ExceptionCode.INVALID_DEPOSIT_ID);
		}

		String refTable = dp.getRefTableName();
		if (refTable == null) {
			throw new CommonException(ExceptionCode.NO_REF_TABLE);
		}

		List<Long> refPk = Arrays.stream(dp.getRefTablePk().split(","))
				.map(String::trim)
				.filter(s -> !s.isBlank())
				.map(Long::valueOf)
				.toList();
		if (CollectionUtils.isEmpty(refPk)) {
			throw new CommonException(ExceptionCode.NO_REF_ID);
		}

		// 결과 리스트(최종 반환)
		List<DepositDetailData> detailDataList = new ArrayList<>();

		// 2) 주문결제
		if ("orders".equalsIgnoreCase(refTable)) {
			List<FindOrdersItemByOrdersData> items =
					ordersMapper.findOrdersItemDataByOrdersId(refPk.getFirst(), null);
			GetOrdersData order = ordersMapper.getOrdersData(refPk.getFirst(), null);

			detailDataList = items.stream()
					.map(item -> DepositDetailData.builder()
							.date(order.getOrdersAt())
							.type("주문결제")
							.productType(item.getCategoryName())
							.productName(item.getProductName())
							.unitPrice(item.getPurchaseUnitPrice())
							.quantity(item.getQuantity())
							.paidAmount(item.getPurchaseTotalPrice())
							.build())
					.toList();

			// 3) 후입금결제
		} else if ("postpaid".equalsIgnoreCase(refTable)) {
			List<Long> invoiceIds = refPk; // 이미 파싱됨
			List<HqInvoice> invoices = hqInvoiceMapper.selectInvoicesByIds(invoiceIds);
			if (invoices.size() != invoiceIds.size()) {
				throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
			}

			detailDataList = invoices.stream()
					.map(inv -> DepositDetailData.builder()
							.date(inv.getInvoiceDate())
							.type("후입금결제")      // 필요 시 "POSTPAID" 그대로 써도 됨
							.productType(inv.getTypeName())
							.productName(inv.getContent())
							.unitPrice(null)
							.quantity(inv.getQuantity())
							.paidAmount(inv.getAmount())    // 인보이스 금액 그대로
							.build())
					.toList();

		} else {
			// 알 수 없는 참조 테이블일 때
			throw new CommonException(ExceptionCode.NO_REF_TABLE);
		}

		// 4) 최종 반환
		return detailDataList;
	}


	DepositTransaction fromDTO(DepositSpendRequest request) {
		String joinedRefPk = request.getRefTablePk().stream().map(String::valueOf)
				.collect(Collectors.joining(","));

		return DepositTransaction.builder().franchiseId(request.getFranchiseId()).type("SPEND")
				.amount(request.getAmount())
				.userId(request.getUserId()).refTableName(request.getRefTableName()).refTablePk(joinedRefPk)
				.taxInvoiceIssued(request.getTaxInvoiceIssued()).build();
	}


	@Transactional
	public List<Long> updateDepositRemarks(List<DepositRemarkRequest> requests) {
		List<Long> updatedIds = new ArrayList<>();
		for (DepositRemarkRequest request : requests) {
			if (depositMapper.findDepositDetail(request.getDepositTransactionId()) == null) {
				throw new CommonException(ExceptionCode.INVALID_DEPOSIT_ID);
			}
			depositMapper.updateDepositRemarks(request.getDepositTransactionId(), request.getRemarks());
			updatedIds.add(request.getDepositTransactionId());
		}
		return updatedIds;
	}

	@Transactional(readOnly = true)
	public byte[] excelDownload(Integer franchiseId, String type,
			LocalDate startDate, LocalDate endDate, String sortBy, String sortDir)
			throws java.io.IOException {
		String orderBy = resolveDepositOrderBy(sortBy, sortDir);
		// 엑셀용 전체 데이터 조회 (페이징 없이)
		List<DepositListData> list = depositMapper.findDepositHistoryFiltered(franchiseId, type,
				startDate, endDate, 999999, 0, true, orderBy);
		String sumStr = depositMapper.findSumDepositHistoryFiltered(franchiseId, type, startDate,
				endDate);

		String[] headers = {"순번", "센터명", "구분", "금액(원)", "잔액(원)", "입금자명", "일자"};

		com.hanahearing.common.utils.ExcelUtils.ExcelBuilder builder =
				com.hanahearing.common.utils.ExcelUtils.createExcelBuilder("예치금_목록_");

		builder.createHeaders(headers);

		int rowNum = 1;
		for (DepositListData data : list) {
			Object[] rowData = {
					rowNum++,                              // 순번
					data.getFranchiseName(),               // 센터명
					convertDepositType(data.getType()),    // 구분
					data.getAmount(),                       // 금액(원)
					data.getBalance(),                      // 잔액(원)
					data.getName(),                         // 입금자명
					data.getOccurredAt()                    // 일자
			};
			builder.addDataRow(rowData);
		}

		// 총 합계 행 추가 (합계 금액에 숫자 포맷 #,###,###,### 적용)
		if (sumStr != null && !sumStr.isEmpty()) {
			String formattedSum = formatAmount(sumStr);
			Object[] sumRow = {
					"",             // 순번 (빈칸)
					"",             // 센터명 (빈칸)
					"",             // 구분 (빈칸)
					"",             // 금액(원) (빈칸)
					"",             // 잔액(원) (빈칸)
					"총 합계",       // 입금자명에 "총 합계" 표시
					formattedSum    // 일자 컬럼에 합계 금액 표시 (포맷 적용)
			};
			builder.addDataRow(sumRow);
		}

		// 잔액·일자 등 컬럼이 ######로 보이지 않도록 열 너비 자동 조정
		builder.autoSizeColumns();

		return builder.build();
	}

	@Transactional
	public DepositRefundReq refundDeposit(DepositRefundReq req, User user) {
		Integer franchiseId = req.getFranchiseId();
		String transferAmount = req.getTransferAmount();
		Long transferAmountLong = Long.valueOf(transferAmount);

		if (transferAmountLong == 0) {
			throw new CommonException(ExceptionCode.BANK_FAILED_NO_TRANSFER_AMOUNT);
		}

		// 현재 잔액, null이거나 출금 금액이 현재 잔액보다 클 경우 에러
		Long currentBalance = depositMapper.findDepositBalance(franchiseId);
		if (currentBalance == null || currentBalance < transferAmountLong) {
			throw new CommonException(ExceptionCode.INSUFFICIENT_BALANCE);
		}

		Long newBalance = currentBalance - transferAmountLong;

		DepositTransaction depositTransaction = DepositTransaction.builder()
				.franchiseId(franchiseId)
				.type("CANCEL_DEPOSIT")
				.amount(transferAmountLong)
				.userId(user.getUserId())
				.balance(newBalance)
				.build();

		// 환불(CANCEL_DEPOSIT: 입금 취소) 내역 삽입, 예치금 잔액 업데이트
		log.info("[예치금 환불] 은행 이체 전, DB에 환불 내역 반영");
		// 예치금 잔액 차감
		Integer upsertResult = depositMapper.upsertDepositBalance(franchiseId, newBalance);
		// 환불 내역 삽입
		Integer insertResult = depositMapper.insertDepositTransaction(depositTransaction);

		// DB 조작 성공 시 이체(신한은행 뱅킹 API)에 사용할 요청 객체 리턴
		// 트랜잭션 분리 위해 이체 메소드는 따로 호출
		if (insertResult >= 1 && upsertResult >= 1) {
			log.info("[예치금 환불] 은행 이체 전, DB에 환불 내역 반영 성공");
			req.setDepositTransactionId(depositTransaction.getDepositTransactionId());

			return req;
		} else {
			log.error("[예치금 환불] 은행 이체 전, DB에 환불 내역 반영 실패");
			throw new CommonException(ExceptionCode.BANK_FAILED_DEPOSIT_UPDATE_FAILED_WHILE_REFUND);
		}
	}

	@Transactional
	public RefundDepositRes refundDepositBanking(DepositRefundReq req) {
		Integer franchiseId = req.getFranchiseId();
		String transferAmount = req.getTransferAmount();
		Long transferAmountLong = Long.valueOf(transferAmount);
		Long depositTransactionId = req.getDepositTransactionId();

		DepositRefundReq depositRefundReq = DepositRefundReq.builder()
				.transferAmount(transferAmount)
				.franchiseId(franchiseId)
				.build();

		// 이체 시도
		try {
			log.info("[예치금 환불] 은행 이체 시도");
			String bankTransferInquiryCode = bankService.depositRefund(depositRefundReq);

			// 내역에 이체 조회 코드 삽입(코드 삽입 실패 시 무시)
			try {
				depositMapper.updateDepositTransactionRefundInquiryCode(bankTransferInquiryCode,
						depositTransactionId);
			} catch (Exception e) {
				// ignored
			}

			return RefundDepositRes.builder()
					.success(true)
					.build();
		}
		// 이체 실패 시 삽입했던 환불 내역 삭제 및 예치금 잔액 원상복구
		catch (Exception e) {
			log.error("[예치금 환불] 은행 이체 실패, DB 원상복구 시도");

			// 예치금 잔액 복구
			Integer upsertResult = depositMapper.increaseDepositBalance(franchiseId, transferAmountLong);
			// 삽입됐던 환불 내역 삭제
			Integer deleteResult = depositMapper.deleteDepositTransaction(depositTransactionId);

			if (upsertResult < 1 || deleteResult < 1) {
				log.error(
						"[예치금 환불] 은행 이체 실패, DB 원상복구 실패, 확인바랍니다. 가맹점 ID: {}, 이체금액: {}",
						franchiseId,
						transferAmount,
						e
				);

				throw new CommonException(ExceptionCode.BANK_FAILED_DEPOSIT_UPDATE_FAILED_WHILE_REFUND2);
			} else {
				log.warn("[예치금 환불] 은행 이체 실패, DB 원상복구 성공");
				return RefundDepositRes.builder()
						.success(false)
						.ex(e)
						.build();
			}
		}
	}

	/**
	 * 금액 문자열을 #,###,###,### 포맷으로 변환
	 */
	private String formatAmount(String amountStr) {
		if (amountStr == null || amountStr.isBlank()) {
			return amountStr;
		}
		try {
			String normalized = amountStr.trim().replace(",", "");
			long value = (long) Double.parseDouble(normalized);
			return new DecimalFormat("#,###,###,###").format(value);
		} catch (NumberFormatException e) {
			return amountStr;
		}
	}

	private String convertDepositType(String type) {
		if (type == null) {
			return "";
		}
		switch (type) {
			case "DEPOSIT":
				return "입금";
			case "SPEND":
				return "결제";
			case "CANCEL_DEPOSIT":
				return "입금취소";
			case "REFUND":
				return "환불";
			default:
				return type;
		}
	}

}
