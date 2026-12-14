package com.hanahearing.hqinvoicestatement.service;


import com.hanahearing.domain.HqInvoiceStatement;
import com.hanahearing.domain.HqInvoiceStatementItem;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.hqinvoicestatement.dto.HqInvoiceStatementListData;
import com.hanahearing.hqinvoicestatement.dto.InvoiceStatementDetailRes;
import com.hanahearing.hqinvoicestatement.dto.IssueMonthlyInvoiceAllReq;
import com.hanahearing.hqinvoicestatement.dto.IssueMonthlyInvoiceSingleReq;
import com.hanahearing.hqinvoicestatement.dto.SearchInvoiceReq;
import com.hanahearing.hqinvoicestatement.dto.SearchInvoiceRes;
import com.hanahearing.hqinvoicestatement.dto.UnpaidInvoiceRes;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.hqinvoicestatement.mapper.HqInvoiceStatementMapper;
import java.util.Map;
import java.time.LocalDate;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Slf4j
@RequiredArgsConstructor
public class HqInvoiceStatementService {

	private final HqInvoiceStatementMapper hqInvoiceStatementMapper;

	private static final Map<String, String> HQ_INVOICE_STATEMENT_LIST_SORT = Map.of(
			"statementMonth", "s.statement_month",
			"centerName", ListSortUtils.text("f.center_name"),
			"hqInvoiceStatementId", "s.hq_invoice_statement_id",
			// invoiceName = center_name + statement_month 조합이므로 동일 순서로 정렬
			"invoiceName", ListSortUtils.textThen("f.center_name", "s.statement_month"));

	private void applyInvoiceStatementListOrderBy(SearchInvoiceReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				HQ_INVOICE_STATEMENT_LIST_SORT,
				"s.hq_invoice_statement_id DESC"));
	}

	//	청구서 조회 검색
	public SearchInvoiceRes getInvoiceStatementList(SearchInvoiceReq req) {
		applyInvoiceStatementListOrderBy(req);

		List<HqInvoiceStatementListData> list = hqInvoiceStatementMapper.getInvoiceStatementList(req);

		int totalCount = hqInvoiceStatementMapper.getInvoiceStatementListCount(req);

		SearchInvoiceRes result = new SearchInvoiceRes();

		result.setList(list);
		result.setTotalCount(totalCount);

		return result;
	}


	// 특정 가맹점 청구서 발행
	@Transactional
	public InvoiceStatementDetailRes issueFranchiseMonthlyInvoice(IssueMonthlyInvoiceSingleReq req) {

		Long franchiseId = req.getFranchiseId();
		LocalDate statementMonth = req.getStatementMonth().withDayOfMonth(1);
		String remark = req.getRemark();

		// (멱등) 이미 해당 월에 발행된 청구서가 있으면 삭제하고 재발행
		HqInvoiceStatement exist = hqInvoiceStatementMapper.existsStatementFor(franchiseId,
				statementMonth);
		if (Objects.nonNull(exist)) {
			hqInvoiceStatementMapper.deleteStatementItem(exist.getHqInvoiceStatementId());
			Integer result = hqInvoiceStatementMapper.deleteStatement(franchiseId, statementMonth);

			if (result != 1) {
				throw new CommonException(ExceptionCode.ERROR_OCCURRED_INVOICE_STATEMENT);
			}
		}

		// 미납 건 조회 - statementMonth 경계 반영
		List<UnpaidInvoiceRes> unpaidList =
				hqInvoiceStatementMapper.selectUnpaidInvoicesForMonth(franchiseId, statementMonth);

		if (unpaidList.isEmpty()) {
			return null; // 발행할게 없음
		}

		long totalAmount = unpaidList.stream().mapToLong(UnpaidInvoiceRes::getAmount).sum();
		int totalQuantity = unpaidList.stream().mapToInt(UnpaidInvoiceRes::getQuantity).sum();

		HqInvoiceStatement statement = new HqInvoiceStatement();
		statement.setFranchiseId(franchiseId);
		statement.setStatementMonth(statementMonth);
		statement.setTotalAmount(totalAmount);
		statement.setTotalQuantity(totalQuantity);
		statement.setRemark(remark);

		hqInvoiceStatementMapper.insertInvoiceStatement(statement);

		List<HqInvoiceStatementItem> items = unpaidList.stream().map(u -> {
			HqInvoiceStatementItem i = new HqInvoiceStatementItem();
			i.setHqInvoiceStatementId(statement.getHqInvoiceStatementId());
			i.setHqInvoiceId(u.getHqInvoiceId());
			i.setType(u.getType());
			i.setBrand(u.getBrand());
			i.setContent(u.getContent());
			i.setQuantity(u.getQuantity());
			i.setAmount(u.getAmount());
			i.setInvoiceDate(u.getInvoiceDate());
			i.setPaidFlag(u.getPaidFlag());
			return i;
		}).collect(Collectors.toList());

		hqInvoiceStatementMapper.insertInvoiceStatementItems(items);

		return getInvoiceStatementDetail(statement.getHqInvoiceStatementId());
	}

	// 모든 가맹점(9999 제외) 일괄 발행
	@Transactional
	public List<InvoiceStatementDetailRes> issueAllFranchisesMonthlyInvoice(
			IssueMonthlyInvoiceAllReq req) {
		LocalDate statementMonth = req.getStatementMonth();
		String remark = req.getRemark();
		LocalDate month = statementMonth.withDayOfMonth(1);

		List<Long> franchiseIds = hqInvoiceStatementMapper.selectActiveFranchiseIdsExcept9999();
		List<InvoiceStatementDetailRes> results = new java.util.ArrayList<>();

		for (Long fid : franchiseIds) {
			// 멱등성: 이미 있으면 skip
			HqInvoiceStatement exist = hqInvoiceStatementMapper.existsStatementFor(fid, month);
			if (Objects.nonNull(exist)) {
				hqInvoiceStatementMapper.deleteStatementItem(exist.getHqInvoiceStatementId());
				Integer result = hqInvoiceStatementMapper.deleteStatement(fid, month);

				if (result != 1) {
					throw new CommonException(ExceptionCode.ERROR_OCCURRED_INVOICE_STATEMENT);
				}
			}
			IssueMonthlyInvoiceSingleReq issueMonthlyInvoiceSingleReq = new IssueMonthlyInvoiceSingleReq();
			issueMonthlyInvoiceSingleReq.setFranchiseId(fid);
			issueMonthlyInvoiceSingleReq.setStatementMonth(month);
			issueMonthlyInvoiceSingleReq.setRemark(remark);

			InvoiceStatementDetailRes res = issueFranchiseMonthlyInvoice(issueMonthlyInvoiceSingleReq);
			if (res != null) {
				results.add(res);
			}
		}
		return results;
	}


	//	청구서 상세 조회
	public InvoiceStatementDetailRes getInvoiceStatementDetail(Long statementId) {
		HqInvoiceStatement header = hqInvoiceStatementMapper.selectStatementHeader(statementId);
		if (header == null) {
			return null;
		}
		List<HqInvoiceStatementItem> items = hqInvoiceStatementMapper.selectStatementItems(statementId);

		InvoiceStatementDetailRes res = new InvoiceStatementDetailRes();
		res.setHeader(header);
		res.setItems(items);
		return res;
	}

}
