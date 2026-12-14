package com.hanahearing.hqinvoice.service;


import com.baroservice.api.BarobillApiService;
import com.hanahearing.domain.HqInvoice;
import com.hanahearing.domain.TradeStatement;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.hqinvoice.dto.HqInvoiceListRes;
import com.hanahearing.hqinvoice.dto.HqInvoiceReq;
import com.hanahearing.hqinvoice.dto.SearchHqInvoiceReq;
import com.hanahearing.hqinvoice.dto.SearchHqInvoiceRes;
import com.hanahearing.hqinvoice.dto.UpdateHqInvoicePayAvailableFlagReq;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.hqinvoice.mapper.HqInvoiceMapper;
import java.util.Map;
import com.hanahearing.hqprocesshistory.service.HqProcessHistoryService;
import com.hanahearing.taxinvoice.dto.RegistTaxInvoiceReq;
import com.hanahearing.taxinvoice.service.TaxInvoiceService;
import com.hanahearing.tradestatement.service.TradeStatementService;
import java.time.LocalDate;
import java.util.List;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class HqInvoiceService {

	private final HqInvoiceMapper hqInvoiceMapper;
	private final BarobillApiService barobillApiService;
	private final TaxInvoiceService taxInvoiceService;
	private final HqProcessHistoryService hqProcessHistoryService;
	private final TradeStatementService tradeStatementService;


	// true 이월, false 이월 x 차단
	private static final boolean ROLL_FORWARD_ADJUSTMENTS = true;

	private static final Map<String, String> HQ_INVOICE_LIST_SORT = Map.ofEntries(
			Map.entry("invoiceDate", "h.invoice_date"),
			Map.entry("hqInvoiceId", "h.hq_invoice_id"),
			Map.entry("centerName", ListSortUtils.text("f.center_name")),
			Map.entry("amount", "h.amount"),
			Map.entry("brand", ListSortUtils.text("h.brand")),
			// 추가 정렬 키
			Map.entry("typeName", ListSortUtils.text("h.\"type\"")),
			Map.entry("quantity", "h.quantity"),
			Map.entry("issuedFlag", "h.issued_flag"),
			Map.entry("paidFlag", "h.paid_flag"),
			Map.entry("payAvailableFlag", "h.pay_available_flag"),
			Map.entry("content", ListSortUtils.text("h.content")),
			Map.entry("remark", ListSortUtils.text("h.remark")));

	private void applyHqInvoiceListOrderBy(SearchHqInvoiceReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				HQ_INVOICE_LIST_SORT,
				"h.invoice_date DESC, h.hq_invoice_id DESC"));
	}

	public SearchHqInvoiceRes searchHqInvoice(SearchHqInvoiceReq req) {
		applyHqInvoiceListOrderBy(req);

		SearchHqInvoiceRes result = new SearchHqInvoiceRes();

		List<HqInvoiceListRes> list = hqInvoiceMapper.getHqInvoiceList(req);

		int totalCount = hqInvoiceMapper.getHqInvoiceListCount(req);

		result.setList(list);
		result.setTotalCount(totalCount);

		return result;

	}


	public HqInvoice getHqInvoiceDetail(Integer hqInvoiceId) {

		return hqInvoiceMapper.getHqInvoiceDetail(hqInvoiceId);

	}


	// 메뉴별 청구서 insert에 따라 issuedFlag, orderId 등 다르게 set해줘야함
	@Transactional
	public HqInvoice insertHqInvoice(HqInvoiceReq req) {

		HqInvoice inv = toHqInvoice(req);
		hqInvoiceMapper.insertHqInvoice(inv);

		Integer hqInvoiceId = inv.getHqInvoiceId();

//		RegistTaxInvoiceReq taxReq = taxInvoiceService.convertHqInvoiceToRegistTaxInvoiceReq(inv);
//
//
//		String mgtKey = (taxReq.getInvoicerParty() != null)
//				? taxReq.getInvoicerParty().getMgtNum()
//				: null;
//
//		if (mgtKey == null || mgtKey.isBlank()) {
//			throw new CommonException(ExceptionCode.TAX_INVOICE_MGTKEY_MISSING);
//		}

		// 바로빌 발행
//		int result = taxInvoiceService.registAndIssueTaxInvoice(taxReq);
//		if (result < 0) {
//
//			throw new CommonException(ExceptionCode.HQ_TAX_INVOICE_ISSUE_FAILED);
//		}

		// 발행 성공: mgt_key + issued_flag + issued_at 동시 업데이트
//		hqInvoiceMapper.markIssuedWithKey(hqInvoiceId, mgtKey);

		HqInvoice hqInvoice = hqInvoiceMapper.getHqInvoiceDetail(hqInvoiceId);

		if (req.isDirectInsertFlag()) {

			// 본부 처리 내역 등록
			hqProcessHistoryService.toHqProcessHistory(hqInvoice.getFranchiseId(), "5", req.getUserId(),
					Long.valueOf(hqInvoiceId));

		}

		//  거래명세서 등록
		// 단가/수량: amount만 있는 구조라면 수량=1, 단가=amount로 넣으면 손실/버림이 없음.
//	int qty = (hqInvoice.getQuantity() == null || hqInvoice.getQuantity() <= 0) ? 1 : hqInvoice.getQuantity(); // 260512 수정
//	long unitPrice = (hqInvoice.getQuantity() != null && hqInvoice.getQuantity() > 0) ? hqInvoice.getAmount() / hqInvoice.getQuantity() : hqInvoice.getAmount(); // 260512 수정

		int qty;
		long unitPrice;

		if (hqInvoice.getQuantity() == null || hqInvoice.getQuantity() == 0) {
			qty = 0;
			unitPrice = hqInvoice.getAmount();
		} else {
			qty = hqInvoice.getQuantity();

			if (qty < 0 || hqInvoice.getAmount() < 0) {
				qty = -Math.abs(qty);
			}
			
			unitPrice = Math.abs(hqInvoice.getAmount() / hqInvoice.getQuantity());
		}

		// 세금유형 Integer -> String 코드로
		String taxTypeCode =
				(hqInvoice.getTaxType() == null) ? "1" : String.valueOf(hqInvoice.getTaxType());

		String remarkText = stripHtml(hqInvoice.getRemark());

		// sourceType: "2" (INVOICE)
		tradeStatementService.addNewOccurrenceLine(
				Long.valueOf(hqInvoice.getFranchiseId()),
				hqInvoice.getInvoiceDate(),       // lineDate
				"2",                              // sourceType: INVOICE
				Long.valueOf(hqInvoiceId),        // sourceId
				null,                             // sourceItemId(없다면 null)
				remarkText,      // description
				taxTypeCode,                      // "1"/"2"
				qty,
				unitPrice,
				0
		);

		return hqInvoice;

	}

	@Transactional
	public HqInvoice updateHqInvoice(HqInvoice hqInvoice) {

		final Integer hqInvoiceId = hqInvoice.getHqInvoiceId();

		// 1) 수정 전
		HqInvoice before = hqInvoiceMapper.getHqInvoiceDetail(hqInvoiceId);
		if (before == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_HQ_INVOICE);
		}

		LocalDate beforeMonth = before.getInvoiceDate().withDayOfMonth(1);
		LocalDate afterMonth = hqInvoice.getInvoiceDate().withDayOfMonth(1);
		boolean monthChanged = !beforeMonth.equals(afterMonth);

		hqInvoice.setMonthChanged(monthChanged);

		// 가맹점 변경 금지
		if (hqInvoice.getFranchiseId() != null &&
				!before.getFranchiseId().equals(hqInvoice.getFranchiseId())) {
			throw new CommonException(ExceptionCode.INVALID_FRANCHISE_INFO);
		}

		// 2) 업데이트
		hqInvoiceMapper.updateHqInvoice(hqInvoice);

		// 본부 처리 내역
		hqProcessHistoryService.toHqProcessHistory(
				before.getFranchiseId(), "5", hqInvoice.getUserId(), Long.valueOf(hqInvoiceId)
		);

		// 거래명세서 반영
		HqInvoice after = hqInvoiceMapper.getHqInvoiceDetail(hqInvoiceId);

		final Long franchiseId = before.getFranchiseId().longValue();

//		String oldTax = toTaxCode(before.getTaxType()); // "1"/"2"
		String newTax = toTaxCode(after.getTaxType());

//		int oldQty =
//				(before.getQuantity() == null || before.getQuantity() <= 0) ? 1 : before.getQuantity();

//		long oldUnit = (before.getQuantity() != null && before.getQuantity() > 0)
//				? before.getAmount() / before.getQuantity() : before.getAmount();
		int newQty;
		long newUnit;

		if (after.getQuantity() == null || after.getQuantity() == 0) {
			newQty = 0;
			newUnit = after.getAmount();
		} else {
			newQty = after.getQuantity();

			if (newQty < 0 || after.getAmount() < 0) {
				newQty = -Math.abs(newQty);
			}

			newUnit = Math.abs(after.getAmount() / after.getQuantity());
		}

		// 원본월 발행 여부 (락 겸 조회)
		TradeStatement beforeHeader = tradeStatementService.ensureHeaderLocked(franchiseId,
				before.getInvoiceDate());

		// 260407 수정
		TradeStatement afterHeader = tradeStatementService.ensureHeaderLocked(franchiseId,
				hqInvoice.getInvoiceDate());
		Long afterTradeStatementId = afterHeader.getTradeStatementId();

		Long sourceId = Long.valueOf(hqInvoiceId);
		String sourceTypeCode = "2"; // INVOICE
		String newDesc = buildInvoiceDesc(after);

		// 수정 발생일(= 조정 기록을 남기고 싶은 기준일)
		LocalDate originalAt = before.getInvoiceDate();
		LocalDate changeHappenedAt = hqInvoice.getInvoiceDate();

// 260407 수정
//		// 월이 바뀌었을 경우
//		if (monthChanged) {
//			tradeStatementService.addReplaceAdjustment(
//					franchiseId,
//					originalAt,
//					changeHappenedAt,
//					sourceTypeCode, sourceId,
//					// -원본
//					oldTax, oldQty, oldUnit,
//					// +신규
//					newTax, newQty, newUnit,
//					0,
//					null
//			);
//		}
//		// 값만 바뀌었을 경우
//		else {
		tradeStatementService.updateOriginalLineWhenUnissued(
				franchiseId,
				originalAt,
				changeHappenedAt,
				sourceTypeCode, sourceId, null,
				newTax, newQty, newUnit,
				0,
				hqInvoice.getRemark(),
				afterTradeStatementId // 260407 수정
		);
//		}

		return hqInvoiceMapper.getHqInvoiceDetail(hqInvoiceId);
	}

//	@Transactional
//	public HqInvoice updateHqInvoice(HqInvoice hqInvoice) {
//
//		final Integer hqInvoiceId = hqInvoice.getHqInvoiceId();
//
//		// 1) 수정 전
//		HqInvoice before = hqInvoiceMapper.getHqInvoiceDetail(hqInvoiceId);
//		if (before == null) {
//			throw new CommonException(ExceptionCode.NOT_FOUND_HQ_INVOICE);
//		}
//
//		// 가맹점 변경 금지
//		if (hqInvoice.getFranchiseId() != null &&
//				!before.getFranchiseId().equals(hqInvoice.getFranchiseId())) {
//			throw new CommonException(ExceptionCode.INVALID_FRANCHISE_INFO);
//		}
//
//		// 2) 업데이트
//		hqInvoiceMapper.updateHqInvoice(hqInvoice);
//
//		// 본부 처리 내역
//		hqProcessHistoryService.toHqProcessHistory(
//				before.getFranchiseId(), "5", hqInvoice.getUserId(), Long.valueOf(hqInvoiceId)
//		);
//
//		// 거래명세서 반영
//		HqInvoice after = hqInvoiceMapper.getHqInvoiceDetail(hqInvoiceId);
//
//		final Long franchiseId = before.getFranchiseId().longValue();
//
//		String oldTax = toTaxCode(before.getTaxType()); // "1"/"2"
//		String newTax = toTaxCode(after.getTaxType());
//
//		int oldQty =
//				(before.getQuantity() == null || before.getQuantity() <= 0) ? 1 : before.getQuantity();
//		long oldUnit = (before.getQuantity() != null && before.getQuantity() > 0)
//				? before.getAmount() / before.getQuantity() : before.getAmount();
//
//		int newQty =
//				(after.getQuantity() == null || after.getQuantity() <= 0) ? 1 : after.getQuantity();
//		long newUnit = (after.getQuantity() != null && after.getQuantity() > 0)
//				? after.getAmount() / after.getQuantity() : after.getAmount();
//
//		LocalDate beforeMonth = before.getInvoiceDate().withDayOfMonth(1);
//		LocalDate afterMonth = after.getInvoiceDate().withDayOfMonth(1);
//		boolean monthChanged = !beforeMonth.equals(afterMonth);
//		boolean valueChanged = !safeEq(before.getAmount(), after.getAmount())
//				|| !safeEq(oldQty, newQty)
//				|| !safeEq(oldUnit, newUnit)
//				|| !safeEq(oldTax, newTax);
//
//		// 원본월 발행 여부 (락 겸 조회)
//		TradeStatement beforeHeader = tradeStatementService.ensureHeaderLocked(franchiseId,
//				before.getInvoiceDate());
//		boolean beforeIssued = "Y".equals(beforeHeader.getIssuedFlag());
//
//		Long sourceId = Long.valueOf(hqInvoiceId);
//		String sourceTypeCode = "2"; // INVOICE
//		String newDesc = buildInvoiceDesc(after);
//		String adjustReason = before.getInvoiceDate() + " 청구 수정";
//
//		// 수정 발생일(= 조정 기록을 남기고 싶은 기준일)
//		LocalDate changeHappenedAt = (after.getUpdatedAt() != null)
//				? after.getUpdatedAt().toLocalDate()
//				: LocalDate.now();
//
//		if (beforeIssued) {
//			// === 원본월 발행(Y) → -원본/+신규를 "수정 발생 월"에 남기되, 그 월이 발행(Y)이면 '다음 미발행 월'로 이월 ===
//			if (monthChanged || valueChanged) {
//
//				// 기본 타겟 월 = 수정 발생 월
//				LocalDate targetMonth = changeHappenedAt.withDayOfMonth(1);
//
//				// 타겟 월 상태 확인
//				TradeStatement targetHeader = tradeStatementService.ensureHeaderLocked(franchiseId,
//						targetMonth);
//
//				if ("Y".equals(targetHeader.getIssuedFlag())) {
//					if (!ROLL_FORWARD_ADJUSTMENTS) {
//						//	이월 X
//						throw new CommonException(ExceptionCode.ALREADY_ISSUED_MONTH);
//					}
//					// 이월: 가장 가까운 '미발행 월'로 이동
//					targetMonth = tradeStatementService.nextUnissuedMonth(franchiseId, changeHappenedAt);
//				}
//
//				// targetMonth에 -원본 +신규 기록
//				tradeStatementService.addReplaceAdjustment(
//						franchiseId,
//						targetMonth,                 // ← 조정이 들어갈 '월' (보통 1일로 전달)
//						before.getInvoiceDate(),     // 원본 발생일(참조)
//						sourceTypeCode, sourceId,
//						// -원본
//						oldTax, oldQty, oldUnit,
//						// +신규
//						newTax, newQty, newUnit,
//						0,
//						newDesc,
//						adjustReason
//				);
//			}
//
//		} else {
//			// === 원본월 미발행(N) → 직접 UPDATE/이동 ===
//			if (monthChanged) {
//				tradeStatementService.moveOriginalLineWhenUnissued(
//						franchiseId, before.getInvoiceDate(),
//						franchiseId, after.getInvoiceDate(),
//						sourceTypeCode, sourceId,
//						newTax, newQty, newUnit,
//						0,
//						newDesc
//				);
//			} else if (valueChanged) {
//				tradeStatementService.updateOriginalLineWhenUnissued(
//						franchiseId,
//						after.getInvoiceDate(),
//						sourceTypeCode, sourceId, null,
//						newTax, newQty, newUnit,
//						0,
//						newDesc
//				);
//			}
//		}
//
//		return hqInvoiceMapper.getHqInvoiceDetail(hqInvoiceId);
//	}

	@Transactional
	public HqInvoice reIssueTaxInvoice(HqInvoice hqInvoice) {

		RegistTaxInvoiceReq taxReq =
				taxInvoiceService.convertHqInvoiceToUpdateTaxInvoiceReq(hqInvoice, "1");

		Integer hqInvoiceId = hqInvoice.getHqInvoiceId();

		String mgtKey = (taxReq.getInvoicerParty() != null)
				? taxReq.getInvoicerParty().getMgtNum()
				: null;

		int result = taxInvoiceService.registAndIssueTaxInvoice(taxReq);
		if (result < 0) {
			throw new CommonException(ExceptionCode.HQ_TAX_INVOICE_ISSUE_FAILED);
		}

		hqInvoice.setMgtKey(mgtKey);

		hqInvoiceMapper.markIssuedWithKey(hqInvoiceId, mgtKey);

		// 재발행 시 기존 pay_available_flag 유지 (null로 덮어쓰지 않음)
		HqInvoice before = hqInvoiceMapper.getHqInvoiceDetail(hqInvoiceId);
		hqInvoice.setPayAvailableFlag(before.getPayAvailableFlag());

		hqInvoiceMapper.updateHqInvoice(hqInvoice);

		return hqInvoiceMapper.getHqInvoiceDetail(hqInvoiceId);

	}

	//	발행 취소 후 청구서 삭제까지 포함
	@Transactional
	public void cancelTaxInvoice(HqInvoice hqInvoice) {

		Integer hqInvoiceId = hqInvoice.getHqInvoiceId();

//		RegistTaxInvoiceReq taxReq =
//				taxInvoiceService.convertHqInvoiceToUpdateTaxInvoiceReq(hqInvoice,"4");
//
//		String mgtKey = (taxReq.getInvoicerParty() != null)
//				? taxReq.getInvoicerParty().getMgtNum()
//				: null;
//
//		int result = taxInvoiceService.registAndIssueTaxInvoice(taxReq);
//		if (result < 0) {
//			throw new CommonException(ExceptionCode.HQ_TAX_INVOICE_ISSUE_FAILED);
//		}
//
//		hqInvoice.setMgtKey(mgtKey);

// 수정발행(취소건으로) 승인번호로 가야할지 기존 번호로 가야할지 판단 필요 => 어차피 삭제 항목이긴 함
//		hqInvoiceMapper.markIssuedWithKey(hqInvoiceId, mgtKey);

		//		본부처리내역 등록
		hqProcessHistoryService.toHqProcessHistory(hqInvoice.getFranchiseId(), "5",
				hqInvoice.getUserId(),
				Long.valueOf(hqInvoiceId));

		hqInvoiceMapper.deleteHqInvoice(hqInvoiceId);

	}


	private static String toTaxCode(Integer taxType) {
		// null -> 과세("1") 기본
		return (taxType == null) ? "1" : String.valueOf(taxType);
	}

	private static boolean safeEq(Object a, Object b) {
		if (a == b) {
			return true;
		}
		if (a == null || b == null) {
			return false;
		}
		return a.equals(b);
	}

	private String buildInvoiceDesc(HqInvoice inv) {
		String brand = (inv.getBrand() == null) ? "" : inv.getBrand().trim();
		String content = (inv.getContent() == null) ? "" : inv.getContent().trim();
		return (brand.isEmpty() ? "" : "[" + brand + "] ") + content;
	}

	public HqInvoice toHqInvoice(HqInvoiceReq req) {
		return HqInvoice.builder()
				.franchiseId(req.getFranchiseId())
				.type(req.getType())
				.brand(req.getBrand())
				.content(req.getContent())
				.quantity(req.getQuantity() != null ? req.getQuantity() : 1)
				.amount(req.getAmount() != null ? req.getAmount() : 0L)
				.invoiceDate(req.getInvoiceDate() != null ? req.getInvoiceDate() : LocalDate.now())
				.remark(req.getRemark())
				.ordersId(req.getOrdersId())
				.ordersItemId(req.getOrdersItemId())
				.repairId(req.getRepairId())
				.taxType(req.getTaxType())
				.issuedFlag(false)
				.paidFlag(false)
				.managerId(req.getUserId())
				.payAvailableFlag(req.getPayAvailableFlag())
				.build();
	}

	// HTML 태그 제거 및 <br> → 개행 변환
	private String stripHtml(String html) {
		if (html == null || html.isBlank()) {
			return "";
		}
		// <br>, <br/> 등은 개행으로 대체
		String text = html.replaceAll("(?i)<br\\s*/?>", "\n");
		// p, div 같은 블록태그는 개행으로 구분
		text = text.replaceAll("(?i)</p>|</div>|</li>|</tr>", "\n");
		// 나머지 태그 제거
		text = text.replaceAll("<[^>]+>", "");
		// 연속 공백 및 개행 정리
		text = text.replaceAll("[\\t ]+", " ").trim();
		return text;
	}

	@Transactional
	public void updateHqInvoicePayAvailableFlag(UpdateHqInvoicePayAvailableFlagReq req) {
		List<Integer> hqInvoiceIdList = req.getHqInvoiceIdList();

		if (Objects.isNull(hqInvoiceIdList) || hqInvoiceIdList.isEmpty()) {
			throw new CommonException(ExceptionCode.FAILED_UPDATE_PAY_AVAILABLE_FLAG);
		}

		hqInvoiceMapper.updateHqInvoicePayAvailableFlag(hqInvoiceIdList);
	}
}
