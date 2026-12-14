package com.hanahearing.account.postpaid.service;

import static com.hanahearing.common.utils.StringProcessingUtils.getStackTraceAsString;

import com.hanahearing.account.deposit.dto.DepositSpendRequest;
import com.hanahearing.account.deposit.service.DepositService;
import com.hanahearing.account.postpaid.dto.request.PostPaidReq;
import com.hanahearing.account.postpaid.dto.request.PostpaidRequest;
import com.hanahearing.account.postpaid.dto.request.SearchPostPaidReq;
import com.hanahearing.account.postpaid.dto.response.PostpaidDetailData;
import com.hanahearing.account.postpaid.dto.response.SearchPostPaidData;
import com.hanahearing.account.postpaid.dto.response.SearchPostPaidRes;
import com.hanahearing.account.postpaid.kginicis.dto.req.PgPaymentApprovalReq;
import com.hanahearing.account.postpaid.kginicis.dto.req.PgRequestInitReq;
import com.hanahearing.account.postpaid.kginicis.dto.res.PgPaymentApprovalRes;
import com.hanahearing.account.postpaid.kginicis.dto.res.PgPaymentVoidRes;
import com.hanahearing.account.postpaid.kginicis.dto.res.PgRequestInitRes;
import com.hanahearing.account.postpaid.kginicis.manager.PostpaidKgInicisManager;
import com.hanahearing.account.postpaid.mapper.PostpaidMapper;
import com.hanahearing.common.MailSendManager;
import com.hanahearing.common.utils.ListSortUtils;
import java.util.Map;
import com.hanahearing.domain.HqInvoice;
import com.hanahearing.domain.Postpaid;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.hqinvoice.mapper.HqInvoiceMapper;
import java.util.List;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


@Slf4j
@Service
@RequiredArgsConstructor
public class PostpaidService {

	private final PostpaidMapper postpaidMapper;
	private final MailSendManager mailSendManager;
	private final PostpaidKgInicisManager kgInicisManager;
	private final PostpaidPgPaymentService pgPaymentService;
	private final HqInvoiceMapper hqInvoiceMapper;
	private final DepositService depositService;

	private static final Map<String, String> POSTPAID_LIST_SORT = Map.ofEntries(
			Map.entry("invoiceDate", "h.invoice_date"),
			Map.entry("hqInvoiceId", "h.hq_invoice_id"),
			Map.entry("centerName", ListSortUtils.text("f.center_name")),
			Map.entry("amount", "h.amount"),
			Map.entry("brand", ListSortUtils.text("h.brand")),
			// 추가 정렬 키
			Map.entry("typeName", ListSortUtils.text("h.\"type\"")),
			Map.entry("content", ListSortUtils.text("h.content")),
			Map.entry("quantity", "h.quantity"),
			Map.entry("issuedFlag", "h.issued_flag"),
			Map.entry("remark", ListSortUtils.text("h.remark")),
			Map.entry("paidFlag", "h.paid_flag"));

	private void applyPostPaidListOrderBy(SearchPostPaidReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				POSTPAID_LIST_SORT,
				"h.invoice_date DESC, h.hq_invoice_id DESC"));
	}

// TODO: 후입금 로직 새로 진행중

//    후입금 검색

	public SearchPostPaidRes getPostPaidList(SearchPostPaidReq req) {
		applyPostPaidListOrderBy(req);

		List<SearchPostPaidData> list = postpaidMapper.getPostPaidList(req);

		int totalCount = postpaidMapper.getPostPaidListCount(req);
		int totalAmount = postpaidMapper.getPostPaidListAmount(req);

		SearchPostPaidRes result = new SearchPostPaidRes();

		result.setList(list);
		result.setTotalCount(totalCount);
		result.setTotalAmount(totalAmount);

		return result;

	}


	//    가맹점 별 미수금 조회
	public Long getUnpaidAmountByFranchise(Integer franchiseId) {

		return postpaidMapper.getUnpaidAmountByFranchise(franchiseId);
	}


	//    미수금 납부
	@Transactional
	public Long payoffPostpaidByDeposit(PostPaidReq req) {
		List<Long> hqInvoiceIds = req.getHqInvoiceIds();
		Integer franchiseId = req.getFranchiseId();
		Long userId = req.getUserId();

		if (hqInvoiceIds == null || hqInvoiceIds.isEmpty()) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		// 청구서 조회
		List<HqInvoice> invoices = hqInvoiceMapper.selectInvoicesByIds(hqInvoiceIds);

		if (invoices.size() != hqInvoiceIds.size()) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		// 동일 가맹점 + 미납 여부 확인
		boolean sameFranchise = invoices.stream().allMatch(i -> i.getFranchiseId().equals(franchiseId));
		boolean allUnpaid = invoices.stream().allMatch(i -> Boolean.FALSE.equals(i.getPaidFlag()));
		if (!sameFranchise || !allUnpaid) {
			throw new CommonException(ExceptionCode.NO_INVOICE_INFO);
		}

		// 결제 금액 (req.amount vs DB 합산 검증)
		long totalAmount = invoices.stream().mapToLong(x -> {
			if (x.getQuantity() < 0 || x.getAmount() < 0) {
				return -Math.abs(x.getAmount());
			} else {
				return Math.abs(x.getAmount());
			}
		}).sum();
		if (!Objects.equals(totalAmount, req.getAmount())) {
			throw new CommonException(ExceptionCode.INVALID_POSTPAID_AMOUNT);
		}

		// DepositSpendRequest 생성
		DepositSpendRequest spendReq = DepositSpendRequest.forPostpaid(
				franchiseId,
				totalAmount,
				userId,
				hqInvoiceIds
		);

//        예치금 차감
		Long depositTxId = depositService.spendDeposit(spendReq);

//        HqInvoice paid 처리
		hqInvoiceMapper.batchMarkInvoicesPaid(hqInvoiceIds);

		return depositTxId;
	}


	// 1. 후입금 요청
	@Transactional
	public void requestPostpaid(PostpaidRequest request) {
		if (postpaidMapper.checkRepairExist(request.getRepairId()) < 1) {
			throw new CommonException(ExceptionCode.NO_INVOICE_INFO);
		}

		Postpaid postpaid = fromDTO(request);
		postpaidMapper.insertPostpaidRequest(postpaid);
	}

	// 2. 미수금 입금 로직 후입금 상태 변경
	@Transactional
	public void updatePostpaidCompleted(List<Long> postpaidIdList) {
		for (Long postpaidId : postpaidIdList) {
			postpaidMapper.updatePostpaidStatusCompleted(postpaidId);
		}
	}

	// 3. 후입금 내역 조회
//    public PostPaidListResponse findPostpaidList(Integer franchiseId, Boolean isPaid, LocalDate startDate, LocalDate endDate, int page, int size) {
//        int offset = (page - 1) * size;
//        Long count = postpaidMapper.countPostpaidList(franchiseId, isPaid, startDate, endDate);
//        List<PostpaidListData> list = postpaidMapper.findPostpaidList(franchiseId, isPaid, startDate, endDate, size, offset);
//        return new PostPaidListResponse(count, list);
//    }

	// 한도 체크 - 청구서 발행일로부터 30일 이내에 납부되지 않은 미수금이 있을 시, 31일 째부터 상품 주문 불가능
	public Boolean checkLimit(Integer franchiseId) {
		return !(postpaidMapper.checkPostpaid(franchiseId) <= 0);
	}


	// 4. 후입금 내역 상세 조회
	public PostpaidDetailData getPostpaidDetail(Long postpaidId) {

		PostpaidDetailData detailData = postpaidMapper.findPostpaidDetail(postpaidId);
		if (detailData == null) {
			throw new CommonException(ExceptionCode.INVALID_POSTPAID_ID);
		}

		detailData.setType("REPAIR");
		detailData.setPaidAmount(detailData.getRepairPrice());
		return detailData;
	}


	private Postpaid fromDTO(PostpaidRequest request) {
		return Postpaid.builder().repairId(request.getRepairId()).franchiseId(request.getFranchiseId())
				.amount(request.getAmount()).build();
	}


	// --- pg
	public PgRequestInitRes initializePgRequest(User user, PgRequestInitReq req) {
		return kgInicisManager.InitializePgRequest(user, req);
	}

	public PgPaymentApprovalRes requestPgPaymentApproval(PgPaymentApprovalReq req) {
		return kgInicisManager.requestPgPaymentApproval(req);
	}


	public String controlPgPaymentApproval(User user, PgPaymentApprovalReq req) {
		try {
			PgPaymentApprovalRes pgPaymentApprovalRes = requestPgPaymentApproval(
					req); // NOTE : 승인 요청 API 전송 및 응답 확인
			if (!pgPaymentApprovalRes.getResultCode().equals("0000")) {
				return "/hanahearing/deposit/cancel";
			}
			try {
				pgPaymentService.createPostpaidPaymentInicis(
						pgPaymentApprovalRes); // NOTE : 승인 완료한 데이터 DB 저장
			} catch (Exception e) { // NOTE : DB 저장 시 예외 발생 => 망취소 처리
				mailSendManager.sendErrorLog("nova@g9soft.com", "1번 구간" + getStackTraceAsString(e));
				PgPaymentVoidRes pgPaymentVoidRes = requestPgPaymentVoid(req,
						pgPaymentApprovalRes); // NOTE : 망취소 요청
				pgPaymentService.createPaymentCancelFailLog(pgPaymentVoidRes,
						pgPaymentApprovalRes.getTotPrice()); // NOTE : 망취소 실패시에만 망취소 요청 데이터 저장 --> 결제 진행 과정 중에 문제 생겼을 시 결제 취소
				return "/hanahearing/deposit/cancel"; // NOTE : 실패 시 실패 페이지로 redirect
			}

			return "/hanahearing/deposit/success"; // NOTE : 성공 시 성공 페이지로 redirect
		} catch (Exception e) {
			mailSendManager.sendErrorLog("nova@g9soft.com", "2번 구간" + getStackTraceAsString(e));
			return "/hanahearing/deposit/cancel";
		}
	}

	// NOTE : void = 망취소라는 의미
	public PgPaymentVoidRes requestPgPaymentVoid(PgPaymentApprovalReq req, PgPaymentApprovalRes res) {
		return kgInicisManager.requestPgPaymentVoid(req, res);
	}

	@Transactional(readOnly = true)
	public byte[] excelDownload(SearchPostPaidReq req) throws java.io.IOException {
		req.setExcel(true);
		applyPostPaidListOrderBy(req);
		List<SearchPostPaidData> list = postpaidMapper.getPostPaidList(req);

		String[] headers = {"순번", "센터명", "구분", "브랜드", "내용", "수량", "금액", "일자", "발행", "비고", "상태"};

		com.hanahearing.common.utils.ExcelUtils.ExcelBuilder builder =
				com.hanahearing.common.utils.ExcelUtils.createExcelBuilder("후입금_목록_");
		builder.createHeaders(headers);

		int rowNum = 1;
		for (SearchPostPaidData data : list) {
			// paidFlag가 false(미수금)인 경우 금액을 음수로 표시
			Long displayAmount = data.getAmount();
			if (Boolean.FALSE.equals(data.getPaidFlag()) && displayAmount != null) {
				displayAmount = -displayAmount;
			}

			Object[] rowData = {
					rowNum++,                                    // 순번
					data.getCenterName(),                        // 센터명
					data.getTypeName(),                          // 구분
					data.getBrand(),                              // 브랜드
					data.getContent(),                           // 내용
					data.getQuantity(),                          // 수량
					displayAmount,                               // 금액 (미수금은 음수로 표시)
					data.getInvoiceDate(),                       // 일자
					convertIssuedFlag(data.getIssuedFlag()),    // 발행
					data.getRemark(),                            // 비고
					data.getPaidFlagName()                       // 상태
			};
			builder.addDataRow(rowData);
		}

		return builder.build();
	}

	private String convertIssuedFlag(Boolean issuedFlag) {
		if (issuedFlag == null) {
			return "";
		}
		return issuedFlag ? "발행완료" : "미발행";
	}
}

