package com.hanahearing.taxinvoice.service;

import com.baroservice.api.BarobillApiService;
import com.baroservice.ws.ArrayOfSimpleTaxInvoiceEx;
import com.baroservice.ws.PagedTaxInvoiceEx;
import com.baroservice.ws.SimpleTaxInvoiceEx;
import com.hanahearing.domain.BarobillTaxInvoiceList;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.FranchiseBarobill;
import com.hanahearing.exception.BarobillException;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.taxinvoice.dto.IdDatePaginationReq;
import com.hanahearing.taxinvoice.dto.TaxInvoiceListRes;
import com.hanahearing.taxinvoice.mapper.TaxInvoiceMapper;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * 세금계산서 목록 조회(DB 우선), 전체 가맹점 건수 비교, 기간별 sync, API 응답 → DB 저장 전담.
 */
@Service
@Slf4j
@RequiredArgsConstructor
public class TaxInvoiceListCacheService {

	/**
	 * 바로빌 API 요청용 날짜 포맷 (yyyyMMdd)
	 */
	private static final DateTimeFormatter BAROBILL_DATE = DateTimeFormatter.ofPattern("yyyyMMdd");

	private static final Map<String, String> TAX_INVOICE_LIST_SORT = Map.ofEntries(
			Map.entry("issueDT", "issue_dt"),
			Map.entry("writeDate", "write_date"),
			Map.entry("taxType", "NULLIF(payload::json->>'taxType', '')::int"),
			Map.entry("invoiceeCorpName", ListSortUtils.text("invoicee_corp_name")),
			Map.entry("invoiceeCorpNum", ListSortUtils.text("NULLIF(payload::json->>'invoiceeCorpNum', '')")),
			Map.entry("invoiceeCEOName", ListSortUtils.text("NULLIF(payload::json->>'invoiceeCEOName', '')")),
			Map.entry("amountTotal", "NULLIF(payload::json->>'amountTotal', '')::numeric"),
			Map.entry("taxTotal", "NULLIF(payload::json->>'taxTotal', '')::numeric"),
			Map.entry("totalAmount", "NULLIF(payload::json->>'totalAmount', '')::numeric"),
			Map.entry("supplyCostTotal", "NULLIF(payload::json->>'amountTotal', '')::numeric"));

	private final BarobillApiService barobillApiService;
	private final TaxInvoiceMapper taxInvoiceMapper;
	private final FranchiseMapper franchiseMapper;
	private final BarobillTaxInvoiceListConverter converter;

	public TaxInvoiceListRes readTaxInvoice(IdDatePaginationReq req, int type) {

		int franchiseId = req.getFranchiseId();
		boolean isAllFranchise = (franchiseId == 9999 || franchiseId == -1);

		String startDt = req.getStartDt().format(BAROBILL_DATE);
		String endDt = req.getEndDt().format(BAROBILL_DATE);
		int requestedLimit = req.getLimit();
		int requestedPage = req.getPageNo();

		// 페이지/건수 기본값
		if (requestedLimit <= 0) {
			requestedLimit = 10;
		}
		if (requestedPage <= 0) {
			requestedPage = 1;
		}

		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				TAX_INVOICE_LIST_SORT,
				"issue_dt DESC NULLS LAST, write_date DESC NULLS LAST"));

		FranchiseBarobill barobillInfo = getBarobillInfo(franchiseId);
		String bno = normalizeCorpNum(barobillInfo.getBarobillCorpNum());
		// 단일 가맹점일 때만 수신처(센터명) 필터 사용
		String invoiceeCorpNameFilter = null;
		if (!isAllFranchise) {
			Franchise franchise = franchiseMapper.getFranchiseDetail(franchiseId);
			invoiceeCorpNameFilter = Optional.ofNullable(franchise)
					.map(Franchise::getDocumentCenterName)
					.map(String::trim)
					.orElse(null);
		}

		// API 1회 호출로 전체 건수 확인 후 DB 전체 건수와 비교, 다르면 sync
		int dbCount = taxInvoiceMapper.countTaxInvoiceListCacheTotal(bno, type, null);
		PagedTaxInvoiceEx probeResult = fetchPeriodTaxInvoiceFromBarobill(
				barobillInfo.getBarobillCertKey(), bno, barobillInfo.getBarobillContactId(),
				startDt, endDt, 1, 1, type);
		if (probeResult.getCurrentPage() < 0) {
			throw new BarobillException(probeResult.getCurrentPage());
		}
		if (probeResult.getCurrentPage() >= 0) {
			// MaxIndex 미제공 시 페이지·건수로 총 건수 추정
			int apiTotal = probeResult.getMaxIndex() > 0
					? probeResult.getMaxIndex()
					: (probeResult.getMaxPageNum() * Math.max(1, probeResult.getCountPerPage()));
			if (apiTotal != dbCount) {
				syncTaxInvoiceListPeriod(req.getStartDt(), req.getEndDt(), type, franchiseId);
			}
		}

		// DB에서 조회
		int totalCount = taxInvoiceMapper.countTaxInvoiceListCache(
				bno, type, startDt, endDt, invoiceeCorpNameFilter);
		PagedTaxInvoiceEx response = new PagedTaxInvoiceEx();
		response.setCurrentPage(requestedPage);
		response.setCountPerPage(requestedLimit);
		response.setMaxIndex(totalCount);
		response.setMaxPageNum(
				requestedLimit > 0 ? (int) Math.ceil((double) totalCount / requestedLimit) : 0);

		ArrayOfSimpleTaxInvoiceEx responseArray = new ArrayOfSimpleTaxInvoiceEx();
		if (totalCount > 0 && requestedLimit > 0) {
			int offset = (requestedPage - 1) * requestedLimit;
			List<BarobillTaxInvoiceList> cacheList = taxInvoiceMapper.selectTaxInvoiceListCache(
					bno, type, startDt, endDt, invoiceeCorpNameFilter, offset, requestedLimit,
					req.getOrderBy());
			for (BarobillTaxInvoiceList row : cacheList) {
				SimpleTaxInvoiceEx ex = converter.toSimpleTaxInvoiceEx(row);
				if (ex != null) {
					responseArray.getSimpleTaxInvoiceEx().add(ex);
				}
			}
		}
		response.setSimpleTaxInvoiceExList(responseArray);
		Integer usedFranchiseId =
				barobillInfo.getFranchiseId() != null ? barobillInfo.getFranchiseId() : franchiseId;
		return new TaxInvoiceListRes(response, usedFranchiseId);
	}

	/**
	 * 기간별 세금계산서 목록을 바로빌 API에서 전부 조회한 뒤 성공 분만 DB 캐시에 저장한다. type 1=매출, 2=매입. franchiseId 9999 또는 -1 이면
	 * 전체(첫 번째 barobill 정보 사용).
	 */
	@Transactional
	public void syncTaxInvoiceListPeriod(LocalDate startDt, LocalDate endDt, int type,
			int franchiseId) {
		String startDtStr = startDt.format(BAROBILL_DATE);
		String endDtStr = endDt.format(BAROBILL_DATE);

		FranchiseBarobill barobillInfo = getBarobillInfo(franchiseId);
		String bno = normalizeCorpNum(barobillInfo.getBarobillCorpNum());
		String k = barobillInfo.getBarobillCertKey();
		String bid = barobillInfo.getBarobillContactId();
		final int barobillLimit = 100; // 바로빌 API 1회 조회 건수
		int barobillPage = 1;
		Set<String> apiMgtKeys = new LinkedHashSet<>();

		try {
			while (true) {
				PagedTaxInvoiceEx pageResult = fetchPeriodTaxInvoiceFromBarobill(
						k, bno, bid, startDtStr, endDtStr, barobillLimit, barobillPage, type);

				if (pageResult.getCurrentPage() < 0) {
					throw new BarobillException(pageResult.getCurrentPage());
				}

				saveTaxInvoiceListFromBarobillResponse(bno, type, pageResult);

				List<SimpleTaxInvoiceEx> pageList = getSimpleTaxInvoiceList(pageResult);
				for (SimpleTaxInvoiceEx item : pageList) {
					String mgtKey = BarobillTaxInvoiceListConverter.getMgtKeyFromSimpleTaxInvoiceEx(item);
					if (mgtKey != null && !mgtKey.isBlank()) {
						apiMgtKeys.add(mgtKey);
					}
				}

				// 마지막 페이지 또는 빈 페이지면 종료
				if (pageList.isEmpty() || barobillPage >= pageResult.getMaxPageNum()) {
					break;
				}
				barobillPage++;
			}

			// 해당 기간 캐시 중 API에 없는 mgtKey 행만 삭제 (API 0건이면 기간 내 전부 삭제)
			taxInvoiceMapper.deleteTaxInvoiceListCacheByPeriodExceptMgtKeys(
					bno, type, startDtStr, endDtStr, new ArrayList<>(apiMgtKeys));
		} catch (BarobillException e) {
			throw e;
		} catch (Exception e) {
			log.error("바로빌 API 호출 실패 (franchiseId: {})", franchiseId, e);
			throw new BarobillException(extractErrorCodeFromException(e));
		}
	}

	/**
	 * 바로빌 API 페이지 응답을 엔티티로 변환 후 캐시 테이블에 upsert
	 */
	private void saveTaxInvoiceListFromBarobillResponse(String barobillCorpNum, int type,
			PagedTaxInvoiceEx pageResult) {
		if (pageResult == null || pageResult.getCurrentPage() < 0) {
			return;
		}
		List<SimpleTaxInvoiceEx> pageList = getSimpleTaxInvoiceList(pageResult);
		for (SimpleTaxInvoiceEx item : pageList) {
			try {
				BarobillTaxInvoiceList row = converter.toEntity(item, barobillCorpNum, type);
				if (row != null && row.getMgtKey() != null && !row.getMgtKey().isBlank()) {
					taxInvoiceMapper.upsertTaxInvoiceListCache(row);
				}
			} catch (Exception e) {
				log.warn("세금계산서 목록 캐시 저장 실패 - mgtKey 등 스킵", e);
			}
		}
	}

	/**
	 * 가맹점 ID로 바로빌 인증 정보 조회. 9999/-1이면 전체용(첫 번째 barobill 사용)
	 */
	private FranchiseBarobill getBarobillInfo(int franchiseId) {
		if (franchiseId == 9999 || franchiseId == -1) {
			List<FranchiseBarobill> allBarobill = taxInvoiceMapper.selectAllBarobillFranchises();
			if (allBarobill == null || allBarobill.isEmpty()) {
				throw new CommonException(ExceptionCode.NOT_FOUND_BAROBILL_INFO);
			}
			return allBarobill.get(0);
		}
		FranchiseBarobill barobillInfo = taxInvoiceMapper.getBrobillInfoFromFranchise(franchiseId);
		if (barobillInfo == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_BAROBILL_INFO);
		}
		return barobillInfo;
	}

	/**
	 * 사업자번호에서 하이픈 제거 (바로빌 API 형식)
	 */
	private static String normalizeCorpNum(String corpNum) {
		return corpNum == null ? "" : corpNum.replaceAll("-", "");
	}

	/**
	 * 기간별 세금계산서 목록 API 호출. type 1=매출, 그 외=매입
	 */
	private PagedTaxInvoiceEx fetchPeriodTaxInvoiceFromBarobill(String certKey, String corpNum,
			String contactId,
			String startDt, String endDt, int pageSize, int pageNo, int type) {
		if (type == 1) {
			return barobillApiService.taxInvoice.getPeriodTaxInvoiceSalesList(
					certKey, corpNum, contactId, 1, 2, startDt, endDt, pageSize, pageNo);
		}
		return barobillApiService.taxInvoice.getPeriodTaxInvoicePurchaseList(
				certKey, corpNum, contactId, 1, 2, startDt, endDt, pageSize, pageNo);
	}

	/**
	 * PagedTaxInvoiceEx에서 SimpleTaxInvoiceEx 리스트 안전 추출 (null 시 빈 리스트)
	 */
	private List<SimpleTaxInvoiceEx> getSimpleTaxInvoiceList(PagedTaxInvoiceEx pageResult) {
		if (pageResult == null) {
			return Collections.emptyList();
		}
		ArrayOfSimpleTaxInvoiceEx pageArray = pageResult.getSimpleTaxInvoiceExList();
		if (pageArray == null) {
			return Collections.emptyList();
		}
		return Optional.ofNullable(pageArray.getSimpleTaxInvoiceEx()).orElse(Collections.emptyList());
	}

	private int extractErrorCodeFromException(Exception e) {
		String msg = e.getMessage();
		if (msg == null) {
			return -99999;
		}
		Pattern pattern = Pattern.compile("-\\d+");
		Matcher matcher = pattern.matcher(msg);
		if (matcher.find()) {
			return Integer.parseInt(matcher.group());
		}
		return -99999;
	}
}
