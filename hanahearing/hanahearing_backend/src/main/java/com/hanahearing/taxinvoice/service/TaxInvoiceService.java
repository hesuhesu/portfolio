package com.hanahearing.taxinvoice.service;


import com.baroservice.api.BarobillApiService;
import com.baroservice.ws.ArrayOfTaxInvoiceTradeLineItem;
import com.baroservice.ws.InvoiceParty;
import com.baroservice.ws.TaxInvoice;
import com.baroservice.ws.TaxInvoiceStateEX;
import com.baroservice.ws.TaxInvoiceTradeLineItem;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.FranchiseBarobill;
import com.hanahearing.domain.HqInvoice;
import com.hanahearing.domain.Orders;
import com.hanahearing.domain.OrdersItem;
import com.hanahearing.domain.TradeStatementLine;
import com.hanahearing.domain.TransactionStatementBasic;
import com.hanahearing.exception.BarobillException;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.orders.mapper.OrdersMapper;
import com.hanahearing.taxinvoice.dto.IdDatePaginationReq;
import com.hanahearing.taxinvoice.dto.InvoicePartyReq;
import com.hanahearing.taxinvoice.dto.OrdersItemJoin;
import com.hanahearing.taxinvoice.dto.ReadSarTaxInvoiceItemReq;
import com.hanahearing.taxinvoice.dto.RegistTaxInvoiceReq;
import com.hanahearing.taxinvoice.dto.TaxInvoiceDetailReq;
import com.hanahearing.taxinvoice.dto.TaxInvoiceListRes;
import com.hanahearing.taxinvoice.mapper.TaxInvoiceMapper;
import com.hanahearing.tradestatement.dto.TradeStatementDetailRes;
import com.hanahearing.tradestatement.mapper.TradeStatementMapper;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.security.SecureRandom;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.TemporalAdjusters;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.Random;
import java.util.function.Function;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@Slf4j
@RequiredArgsConstructor
public class TaxInvoiceService {


	private final BarobillApiService barobillApiService;

	private final TaxInvoiceMapper taxInvoiceMapper;

	private final FranchiseMapper franchiseMapper;

	private final TaxInvoiceListCacheService listCacheService;

	private final OrdersMapper ordersMapper;

	private final TradeStatementMapper tradeStatementMapper;


	public TaxInvoiceListRes readTaxInvoiceSales(IdDatePaginationReq req) {
		return listCacheService.readTaxInvoice(req, 1);
	}

	public TaxInvoiceListRes readTaxInvoicePurchase(IdDatePaginationReq req) {
		return listCacheService.readTaxInvoice(req, 2);
	}

	//	연동없이 바로빌 정보 넘김
	public List<TaxInvoiceTradeLineItem> readTaxInvoiceItemsRaw(ReadSarTaxInvoiceItemReq req) {
		FranchiseBarobill barobillInfo = taxInvoiceMapper.getBrobillInfoFromFranchise(
				req.getFranchiseId());

		String k = barobillInfo.getBarobillCertKey();
		String bno = barobillInfo.getBarobillCorpNum().replaceAll("-", "");
		String mgtKey = req.getNtssendKey();

		TaxInvoice taxInvoice = barobillApiService.taxInvoice.getTaxInvoiceNK(k, bno, mgtKey);
		return taxInvoice.getTaxInvoiceTradeLineItems().getTaxInvoiceTradeLineItem();
	}

	public TaxInvoice readTaxInvoiceDetail(TaxInvoiceDetailReq req) {

		FranchiseBarobill barobillInfo = taxInvoiceMapper.getBrobillInfoFromFranchise(
				req.getFranchiseId());

		if (barobillInfo == null) {

			throw new CommonException(ExceptionCode.NOT_FOUND_BAROBILL_INFO);

		}

		String k = barobillInfo.getBarobillCertKey();
		String bno = barobillInfo.getBarobillCorpNum().replaceAll("-", "");
		String mgtKey = req.getNtssendKey();

		return barobillApiService.taxInvoice.getTaxInvoiceNK(k, bno, mgtKey);

	}

//	 연동 필요할 경우

//	private List<SarTaxInvoiceItemVo> readTaxInvoiceItem(
//			ReadSarTaxInvoiceItemReq req, int type) {
//		BarobillInfoRes barobillInfo = taxInvoiceMapper.getBrobillInfoFromFranchise(req.getId());
//		List<SarTaxInvoiceItemVo> resultList = new ArrayList<>();
//
//		String k = barobillInfo.getBarobillCertKey();
//		String bno = barobillInfo.getBarobillCorpNum().replaceAll("-", "");
//		String mgtKey = req.getNtssendKey();
//		String writeDate = req.getWriteDate();
//
//		List<SarTaxInvoiceItemVo> taxInvoiceItemListWithMappedProject = sarTaxInvoiceMapper.readTaxInvoiceListWithMappedProject(
//				mgtKey, writeDate, type);
//		TaxInvoice taxInvoice = barobillApiService.taxInvoice.getTaxInvoiceNK(k, bno, mgtKey);
//
//		taxInvoice.getTaxInvoiceTradeLineItems().getTaxInvoiceTradeLineItem()
//				.forEach(taxInvoiceItem -> {
//					AtomicInteger projectId = new AtomicInteger(0);
//					AtomicReference<String> projectName = new AtomicReference<>("");
//					AtomicReference<BigDecimal> expectPrice = new AtomicReference<>(new BigDecimal(0));
//
//					Optional<SarTaxInvoiceItemVo> foundItem = taxInvoiceItemListWithMappedProject.stream()
//							.filter(x -> Objects.equals(mgtKey, x.getNtssendKey()) && Objects.equals(writeDate,
//									x.getPurchaseExpiry())).findFirst();
//
//					foundItem.ifPresent(x -> {
//						projectId.set(x.getProjectId());
//						projectName.set(x.getProjectName());
//						expectPrice.set(x.getExpectPrice());
//					});
//
//					resultList.add(SarTaxInvoiceItemVo.builder()
//							.type(type)
//							.expectPrice(expectPrice.get())
//							.ntssendKey(mgtKey)
//							.purchaseExpiry(taxInvoiceItem.getPurchaseExpiry())
//							.name(taxInvoiceItem.getName())
//							.information(taxInvoiceItem.getInformation())
//							.chargeableUnit(taxInvoiceItem.getChargeableUnit())
//							.unitPrice(taxInvoiceItem.getUnitPrice())
//							.amount(taxInvoiceItem.getAmount())
//							.tax(taxInvoiceItem.getTax())
//							.description(taxInvoiceItem.getDescription())
//							.projectId(projectId.get())
//							.projectName(projectName.get())
//							.build());
//				});
//
//		return resultList;
//	}


	public List<Orders> findOrdersBetweenDates(LocalDate fromDate, LocalDate toDate) {

		return taxInvoiceMapper.findOrdersBetweenDates(fromDate, toDate);
	}

	// 세금계산서 상태(국세청 번호 포함) 조회
	public TaxInvoiceStateEX getTaxInvoiceStateEx(Integer franchiseId, String mgtKey) {

		FranchiseBarobill headOfficeBarobillInfo = taxInvoiceMapper.getBrobillInfoFromFranchise(
				franchiseId);

		String certKey = headOfficeBarobillInfo.getBarobillCertKey();
		String corpNum = headOfficeBarobillInfo.getBarobillCorpNum().replaceAll("-", "");

		TaxInvoiceStateEX result = barobillApiService.taxInvoice.getTaxInvoiceStateEX(certKey,
				corpNum, mgtKey);

		return result;
	}


	//	req 예치금 조회/ 주문 조회를 통해 수정 필요
	public int registAndIssueTaxInvoice(RegistTaxInvoiceReq req) {

		//  공급받는 가맹점 ID
		int franchiseId = req.getFranchiseId();

		// 가맹점 바로빌 정보 (ex 본사 9999)
		FranchiseBarobill headOfficeBarobillInfo = taxInvoiceMapper.getBrobillInfoFromFranchise(
				req.getFranchiseId());

		if (headOfficeBarobillInfo == null) {
			throw new BarobillException(-10000);
		}

		String certKey = headOfficeBarobillInfo.getBarobillCertKey();
		String corpNum = headOfficeBarobillInfo.getBarobillCorpNum().replaceAll("-", "");

//
//		// 관리 번호 세팅
//		String newMgtNum = generateMgtNum(franchiseId);
//
//		req.getInvoicerParty().setMgtNum(newMgtNum);

		// mgtKey 필수 체크
		if (req.getInvoicerParty() == null || req.getInvoicerParty().getMgtNum() == null) {
			throw new BarobillException(-25102);
		}

		// 바로빌 객체로 변환
		TaxInvoice taxInvoice = buildTaxInvoiceFromReq(req);

		boolean sendSms = false;
		boolean forceIssue = true;
		String mailTitle = "세금 발행"; // 필요시 req에서 받아도 됨

		int result = barobillApiService.taxInvoice.registAndIssueTaxInvoice(certKey, corpNum,
				taxInvoice, sendSms, forceIssue, mailTitle);

		if (result < 0) {
			log.error("바로빌 세금계산서 발행 실패 - result: {}", result);
			throw new BarobillException(result);
		}
		return result;
	}

	public int UpdateTaxInvoiceEX(RegistTaxInvoiceReq req) {

		//  공급받는 가맹점 ID
		int franchiseId = req.getFranchiseId();

		// 가맹점 바로빌 정보 (ex 본사 9999)
		FranchiseBarobill headOfficeBarobillInfo = taxInvoiceMapper.getBrobillInfoFromFranchise(
				req.getFranchiseId());

		if (headOfficeBarobillInfo == null) {
			throw new BarobillException(-10000);
		}

		String certKey = headOfficeBarobillInfo.getBarobillCertKey();
		String corpNum = headOfficeBarobillInfo.getBarobillCorpNum().replaceAll("-", "");

//
//		// 관리 번호 세팅
//		String newMgtNum = generateMgtNum(franchiseId);
//
//		req.getInvoicerParty().setMgtNum(newMgtNum);

		// mgtKey 필수 체크
		if (req.getInvoicerParty() == null || req.getInvoicerParty().getMgtNum() == null) {
			throw new BarobillException(-25102);
		}

		// 바로빌 객체로 변환
		TaxInvoice taxInvoice = buildTaxInvoiceFromReq(req);

		int result = barobillApiService.taxInvoice.updateTaxInvoiceEX(certKey, corpNum, taxInvoice, 1);

		if (result < 0) {
			log.error("바로빌 세금계산서 발행 실패 - result: {}", result);
			throw new BarobillException(result);
		}
		return result;
	}

	//	주문 정보로 부터 세금계산서 req 세팅 (영세/과세 분리)
	public List<RegistTaxInvoiceReq> convertOrdersToRegistTaxInvoiceReq(Orders order) {

		List<OrdersItemJoin> items = ordersMapper.findOrdersItemByOrdersId(order.getOrdersId());

		if (items == null || items.isEmpty()) {
			// 아이템이 없으면 빈 리스트 반환
			return List.of();
		}

		// 1 과세 : 이어몰드 / 이어몰드 아닌것
		// 2 영세 : 이어몰드 / 이어몰드 아닌것
		// 영세와 과세(그외) 아이템 분리
		var groupedItems = SimpleGrouper.group(items);
		List<RegistTaxInvoiceReq> result = new ArrayList<>();

		// 각 세금 타입별로 세금계산서 생성
		for (Map.Entry<SimpleGrouper.TaxKind, List<List<OrdersItemJoin>>> e : groupedItems.entrySet()) {
			SimpleGrouper.TaxKind taxKind = e.getKey();
			List<List<OrdersItemJoin>> groups = e.getValue();
			int taxType = taxKind.getValue(); // 1=과세, 2=영세

			for (List<OrdersItemJoin> groupItems : groups) {
				RegistTaxInvoiceReq req = new RegistTaxInvoiceReq();
				req.setTaxType(taxType);
				req.setFranchiseId(order.getFranchiseId());
				req.setIssueDirection(1);
				req.setTaxInvoiceType(1); // 일반 계산서
				req.setTaxCalcType(1);    // 일반
				req.setPurposeType(2);    // 청구
				req.setWriteDate(order.getOrdersAt().format(DateTimeFormatter.ofPattern("yyyyMMdd")));

				// 해당 세금 타입 그룹의 금액 계산
				long amountTotal = groupItems.stream()
						.mapToLong(OrdersItem::getPurchaseTotalPrice)
						.sum();

				long taxTotal = (taxType == 1) // 과세일 때만 세금 계산
						? (long) Math.floor(amountTotal * 0.1)
						: 0; // 영세는 세금 0

				req.setAmountTotal(String.valueOf(amountTotal));
				req.setTaxTotal(String.valueOf(taxTotal));
				req.setTotalAmount(String.valueOf(amountTotal + taxTotal));

				req.setCash("0");
				req.setChkBill("0");
				req.setNote("0");
				req.setCredit(String.valueOf(amountTotal + taxTotal));

				// 세금 타입에 따른 비고 설정
//			String taxTypeDesc = (taxType == 2) ? "(영세)" : "(과세)";
//			req.setRemark1("주문 자동 발행 " + taxTypeDesc);
				req.setKwon("1");
				req.setHo("1");
				req.setSerialNum("1");

				// 공급자, 공급받는자 정보
				req.setInvoicerParty(buildInvoiceParty(9999));
				req.setInvoiceeParty(buildInvoiceParty(order.getFranchiseId()));

				// 관리 번호 세팅
				String newMgtNum = generateMgtNum(order.getFranchiseId());
				req.getInvoicerParty().setMgtNum(newMgtNum);

				// 해당 그룹의 품목 변환
				List<TaxInvoiceTradeLineItem> tradeItems = groupItems.stream()
						.map(item -> {
							ordersMapper.updateOrdersItemTaxMgtNum(item.getOrdersItemId(), newMgtNum);

							long amount = item.getPurchaseTotalPrice();
							long tax = (taxType == 1) ? (long) Math.floor(amount * 0.1) : 0;

							TaxInvoiceTradeLineItem line = new TaxInvoiceTradeLineItem();
							line.setPurchaseExpiry(
									order.getOrdersAt().format(DateTimeFormatter.ofPattern("yyyyMMdd")));
							line.setName(item.getProductName());
//						line.setInformation(item.getHearingAidTypeKor());
							line.setChargeableUnit(String.valueOf(item.getQuantity()));
							line.setUnitPrice(String.valueOf(item.getPurchaseUnitPrice()));
							line.setAmount(String.valueOf(amount));
							line.setTax(String.valueOf(tax));
							line.setDescription("");

							return line;
						})
						.collect(Collectors.toList());

				req.setTradeLineItems(tradeItems);
				result.add(req);
			}
		}

		return result;
	}


	// 청구서 세금계산서 발급
	public RegistTaxInvoiceReq convertHqInvoiceToRegistTaxInvoiceReq(HqInvoice hqInvoice) {
		if (hqInvoice == null) {
			return null;
		}

		int taxType = hqInvoice.getTaxType() != null ? hqInvoice.getTaxType() : 1; // 기본 과세
		long amountTotal = hqInvoice.getAmount() != null ? hqInvoice.getAmount() : 0L;
		long taxTotal = (taxType == 1) ? (long) Math.floor(amountTotal * 0.1) : 0L; // 과세만 10%
		long totalAmount = amountTotal + taxTotal;

		RegistTaxInvoiceReq req = new RegistTaxInvoiceReq();
		// 기본값(고정)
		req.setIssueDirection(1);
		req.setTaxInvoiceType(1);  // 일반 계산서
		req.setTaxCalcType(1);     // 일반
		req.setPurposeType(2);     // 청구

		// 세금유형/기본 정보
		req.setTaxType(taxType);

		int franchiseId = hqInvoice.getFranchiseId();
		req.setFranchiseId(hqInvoice.getFranchiseId());

		// 작성일: invoice_date 우선, 없으면 created_at
		String writeDate = null;
		if (hqInvoice.getInvoiceDate() != null) {
			writeDate = hqInvoice.getInvoiceDate().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
		} else if (hqInvoice.getCreatedAt() != null) {
			writeDate = hqInvoice.getCreatedAt().toLocalDate()
					.format(DateTimeFormatter.ofPattern("yyyyMMdd"));
		} else {
			writeDate = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
		}
		req.setWriteDate(writeDate);

		// 금액 합계
		req.setAmountTotal(String.valueOf(amountTotal));
		req.setTaxTotal(String.valueOf(taxTotal));
		req.setTotalAmount(String.valueOf(totalAmount));

		// 결제수단 합계(신용만 사용 예시)
		req.setCash("0");
		req.setChkBill("0");
		req.setNote("0");
		req.setCredit(String.valueOf(totalAmount));

		// 비고
//		String taxTypeDesc = (taxType == 2) ? "(영세)" : "(과세)";
//		String remark = (hqInvoice.getRemark() != null && !hqInvoice.getRemark().isBlank())
//				? hqInvoice.getRemark()
//				: "본부 청구 자동 발행 " + taxTypeDesc;
//		req.setRemark1(remark);

		// 권/호/일련
		req.setKwon("1");
		req.setHo("1");
		req.setSerialNum("1");

		// 공급자/공급받는자
		// 기존에 쓰던 헬퍼 재사용 예시: buildInvoiceParty(공급자 고정ID or 설정값), buildInvoiceParty(가맹점ID)
		req.setInvoicerParty(buildInvoiceParty(9999)); // 예시: 본사(공급자) 식별자
		req.setInvoiceeParty(buildInvoiceParty(hqInvoice.getFranchiseId()));

		// 관리 번호 세팅
		String newMgtNum = generateMgtNum(franchiseId);
		req.getInvoicerParty().setMgtNum(newMgtNum);

		// 품목 1건 구성: content/brand/quantity/amount 기반
		List<TaxInvoiceTradeLineItem> lineItems = new ArrayList<>(1);
		TaxInvoiceTradeLineItem line = new TaxInvoiceTradeLineItem();

		long qty = hqInvoice.getQuantity() != null ? hqInvoice.getQuantity() : 0;
		// 단가: 총액/수량 (수량 0이면 단가 0)
		long unitPrice = (qty > 0) ? amountTotal / qty : 0;
		long lineTax = (taxType == 1) ? (long) Math.floor(amountTotal * 0.1) : 0;

		line.setPurchaseExpiry(writeDate); // 납품/거래일 동일 적용
		line.setName(hqInvoice.getContent());  // 품목명
		line.setInformation(hqInvoice.getBrand()); // 부가정보: 브랜드
		line.setChargeableUnit(String.valueOf(qty));
		line.setUnitPrice(String.valueOf(unitPrice));
		line.setAmount(String.valueOf(amountTotal)); // 품목 금액(총액)
		line.setTax(String.valueOf(lineTax));
		line.setDescription(""); // 필요시 비고

		lineItems.add(line);
		req.setTradeLineItems(lineItems);

		return req;
	}


	//	청구서 세금계산서 수정발급
	public RegistTaxInvoiceReq convertHqInvoiceToUpdateTaxInvoiceReq(HqInvoice hqInvoice,
			String modifyCode) {
		if (hqInvoice == null) {
			return null;
		}

		int taxType = hqInvoice.getTaxType() != null ? hqInvoice.getTaxType() : 1; // 기본 과세
		long amountTotal = hqInvoice.getAmount() != null ? hqInvoice.getAmount() : 0L;
		long taxTotal = (taxType == 1) ? (long) Math.floor(amountTotal * 0.1) : 0L; // 과세만 10%
		long totalAmount = amountTotal + taxTotal;

		RegistTaxInvoiceReq req = new RegistTaxInvoiceReq();
		// 기본값(고정)
		req.setIssueDirection(1);
		req.setTaxInvoiceType(1);  // 일반 계산서
		req.setTaxCalcType(1);     // 일반
		req.setPurposeType(2);     // 청구

		// 세금유형/기본 정보
		req.setTaxType(taxType);

//	수정 코드 입력 (기재 사항 착오 정정으로 고정 )
		req.setModifyCode(modifyCode);

		// 관리 번호로 국세청 인증번호 조회
		String beforeMgtKey = hqInvoice.getMgtKey();

		if (beforeMgtKey == null || beforeMgtKey.isBlank()) {
			throw new CommonException(ExceptionCode.TAX_INVOICE_MGTKEY_MISSING);
		}

		int franchiseId = hqInvoice.getFranchiseId();
		req.setFranchiseId(hqInvoice.getFranchiseId());

		// 작성일: invoice_date 우선, 없으면 created_at
		String writeDate = null;
		if (hqInvoice.getInvoiceDate() != null) {
			writeDate = hqInvoice.getInvoiceDate().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
		} else if (hqInvoice.getCreatedAt() != null) {
			writeDate = hqInvoice.getCreatedAt().toLocalDate()
					.format(DateTimeFormatter.ofPattern("yyyyMMdd"));
		} else {
			writeDate = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
		}
		req.setWriteDate(writeDate);

		// 금액 합계
		req.setAmountTotal(String.valueOf(amountTotal));
		req.setTaxTotal(String.valueOf(taxTotal));
		req.setTotalAmount(String.valueOf(totalAmount));

		// 결제수단 합계(신용만 사용 예시)
		req.setCash("0");
		req.setChkBill("0");
		req.setNote("0");
		req.setCredit(String.valueOf(totalAmount));

		// 비고
//		String taxTypeDesc = (taxType == 2) ? "(영세)" : "(과세)";
//		String remark = (hqInvoice.getRemark() != null && !hqInvoice.getRemark().isBlank())
//				? hqInvoice.getRemark()
//				: "본부 청구 자동 발행 " + taxTypeDesc;
//		req.setRemark1(remark);

		// 권/호/일련
		req.setKwon("1");
		req.setHo("1");
		req.setSerialNum("1");

		// 공급자/공급받는자
		// 기존에 쓰던 헬퍼 재사용 예시: buildInvoiceParty(공급자 고정ID or 설정값), buildInvoiceParty(가맹점ID)
		req.setInvoicerParty(buildInvoiceParty(9999)); // 예시: 본사(공급자) 식별자
		req.setInvoiceeParty(buildInvoiceParty(hqInvoice.getFranchiseId()));

		String newMgtNum = generateMgtNum(franchiseId);
		req.getInvoicerParty().setMgtNum(newMgtNum);

//  국세청 승인 번호 조회
		TaxInvoiceStateEX taxInvoiceStateEX = getTaxInvoiceStateEx(franchiseId, beforeMgtKey);

		String ntsSendKey = taxInvoiceStateEX.getNTSSendKey();

//	 이미 전송된 수정 세금계산서인 경우 원본 세금계산서의 국세청 승인번호 비고1에 입력
		req.setRemark1(ntsSendKey);

		// 품목 1건 구성: content/brand/quantity/amount 기반
		List<TaxInvoiceTradeLineItem> lineItems = new ArrayList<>(1);
		TaxInvoiceTradeLineItem line = new TaxInvoiceTradeLineItem();

		long qty = hqInvoice.getQuantity() != null ? hqInvoice.getQuantity() : 0;
		// 단가: 총액/수량 (수량 0이면 단가 0)
		long unitPrice = (qty > 0) ? amountTotal / qty : 0;
		long lineTax = (taxType == 1) ? (long) Math.floor(amountTotal * 0.1) : 0;

		line.setPurchaseExpiry(writeDate); // 납품/거래일 동일 적용
		line.setName(hqInvoice.getContent());  // 품목명
		// 부가정보: 청구 타입
		String invoiceType = hqInvoice.getType();
		switch (invoiceType) {
			case "1":
				line.setInformation("주문");
				break;
			case "2":
				line.setInformation("수리");
				break;
			case "3":
				line.setInformation("기타");
				break;
			default:
				line.setInformation("");
				break;
		}
		line.setChargeableUnit(String.valueOf(qty));
		line.setUnitPrice(String.valueOf(unitPrice));
		line.setAmount(String.valueOf(amountTotal)); // 품목 금액(총액)
		line.setTax(String.valueOf(lineTax));
		line.setDescription(""); // 필요시 비고

		lineItems.add(line);
		req.setTradeLineItems(lineItems);

		return req;
	}


	//	명세서 세금계산서
	public List<RegistTaxInvoiceReq> convertTradeStatementToRegistTaxInvoiceReqs(
			TradeStatementDetailRes ts) {

		if (ts == null || ts.getItemDataList() == null || ts.getItemDataList().isEmpty()) {
			return Collections.emptyList();
		}

		final int franchiseId = ts.getFranchiseId();

		// 기준일: statementMonth(그 달의 1일) 우선, 없으면 currentDateTime.date, 그것도 없으면 오늘
		LocalDate baseDate = (ts.getStatementMonth() != null)
				? ts.getStatementMonth()
				: (ts.getCurrentDateTime() != null ? ts.getCurrentDateTime().toLocalDate()
						: LocalDate.now());

		// 해당 달의 말일
		LocalDate lastDayOfMonth = baseDate.with(TemporalAdjusters.lastDayOfMonth());
		final String writeDate = lastDayOfMonth.format(DateTimeFormatter.ofPattern("yyyyMMdd"));

		// taxType: "1"(과세), "2"(영세) 외는 무시
		Map<String, List<TradeStatementLine>> byTaxType = ts.getItemDataList().stream()
				.filter(l -> "1".equals(l.getTaxType()) || "2".equals(l.getTaxType()))
				.collect(Collectors.groupingBy(TradeStatementLine::getTaxType));

		List<RegistTaxInvoiceReq> result = new ArrayList<>(2);

		// 과세 그룹 처리
		List<TradeStatementLine> taxableLines = Optional.ofNullable(byTaxType.get("1"))
				.orElse(new ArrayList<>());

		// 로열티
		Map<LocalDate, Integer> royaltySumByDate = new HashMap<>();
		Map<LocalDate, Integer> royaltyTaxSumByDate = new HashMap<>();

		for (TradeStatementLine l : ts.getItemDataList()) {
			int royalty = Optional.ofNullable(l.getHearingAidRoyalty()).orElse(0)
					* l.getQuantity() / 11 * 10;

			if (royalty == 0) {
				continue;
			}

			int royaltyTax = BigDecimal.valueOf(royalty)
					.multiply(BigDecimal.valueOf(0.1))
					.setScale(0, RoundingMode.DOWN)
					.intValue();

			LocalDate date = l.getLineDate();

			royaltySumByDate.merge(date, royalty, Integer::sum);
			royaltyTaxSumByDate.merge(date, royaltyTax, Integer::sum);
		}

		for (LocalDate date : royaltySumByDate.keySet()) {
			int royaltySum = royaltySumByDate.get(date);

			if (royaltySum == 0) {
				continue;
			}

			int royaltyTaxSum = royaltyTaxSumByDate.get(date);

			TradeStatementLine royaltyLine = new TradeStatementLine();
			royaltyLine.setLineDate(date);
			royaltyLine.setProductName(
					date.getMonthValue() + "월 " + date.getDayOfMonth() + "일 로열티");
			royaltyLine.setQuantity(1);
			royaltyLine.setUnitPrice((long) royaltySum + royaltyTaxSum);
			royaltyLine.setSupplyAmount((long) royaltySum);
			royaltyLine.setTaxAmount((long) royaltyTaxSum);

			taxableLines.add(royaltyLine);
		}

		taxableLines.sort(Comparator.comparing(TradeStatementLine::getLineDate));

		if (taxableLines != null && !taxableLines.isEmpty()) {
			result.add(buildInvoiceFromLines(
					franchiseId,
					writeDate,
					taxableLines,
					/*taxType*/ 1,
					/*remark*/ ts.getRemark()
			));
		}

		// 영세 그룹 처리
		List<TradeStatementLine> zeroRatedLines = byTaxType.get("2");
		if (zeroRatedLines != null && !zeroRatedLines.isEmpty()) {
			result.add(buildInvoiceFromLines(
					franchiseId,
					writeDate,
					zeroRatedLines,
					/*taxType*/ 2,
					/*remark*/ ts.getRemark()
			));
		}

		return result;
	}

	private RegistTaxInvoiceReq buildInvoiceFromLines(
			int franchiseId,
			String writeDate,
			List<TradeStatementLine> lines,
			int taxType,
			String remark
	) {
		// 합계 계산 (라인의 값을 신뢰)
		long supplyTotal = safeSumLong(lines, TradeStatementLine::getSupplyAmount, false);

		// 과세 세금계산서 계산 시 하단에서 품목 계산할 때는 세액에서 로열티를 분리하지만
		// taxTotalFromLines과 같이 세액 합계금액을 계산할 때는 세액에서 로열티를 분리하지 않는 현상 발견됨
		long taxTotalFromLines = safeSumLong(lines, TradeStatementLine::getTaxAmount, true);
//		long amountTotalFromLines = safeSumLong(lines, TradeStatementLine::getAmount, false);

		long taxTotal;
		long amountTotal;
		long totalAmount;

		if (taxType == 1) {
			// 과세: 세액 = 라인 세액 합(권장) — 필요시 정책에 따라 floor(supply*0.1) 재계산 옵션 가능
			taxTotal = taxTotalFromLines;
			amountTotal = supplyTotal;               // 공급가 합계
			totalAmount = amountTotal + taxTotal;    // 총액
		} else {
			// 영세
			taxTotal = 0L;
			amountTotal = supplyTotal;               // 영세는 공급가=총액
			totalAmount = amountTotal;
		}

		RegistTaxInvoiceReq req = new RegistTaxInvoiceReq();
		// 고정/기본값
		req.setIssueDirection(1);
		req.setTaxInvoiceType(1);   // 일반 계산서
		req.setTaxCalcType(1);      // 일반
		req.setPurposeType(2);      // 청구
		req.setTaxType(taxType);
		req.setWriteDate(writeDate);

		// 금액
		req.setAmountTotal(String.valueOf(amountTotal));
		req.setTaxTotal(String.valueOf(taxTotal));
		req.setTotalAmount(String.valueOf(totalAmount));

		// 결제수단 합계 (신용만 사용)
		req.setCash("0");
		req.setChkBill("0");
		req.setNote("0");
		req.setCredit(String.valueOf(totalAmount));

		// 비고
//		if (remark != null && !remark.isBlank()) {
//			req.setRemark1(remark);
//		} else {
//			req.setRemark1(taxType == 1 ? "본부 청구 자동 발행(과세)" : "본부 청구 자동 발행(영세)");
//		}

		// 권/호/일련 (필요시 정책값으로 조정)
		req.setKwon("1");
		req.setHo("1");
		req.setSerialNum("1");

		// 공급자/공급받는자
		req.setInvoicerParty(buildInvoiceParty(9999));       // 본사(공급자) - 예시
		req.setInvoiceeParty(buildInvoiceParty(franchiseId)); // 가맹점(공급받는자)

		// 관리번호 부여 (공급자 측 mgtNum)
		String newMgtNum = generateMgtNum(franchiseId);
		req.getInvoicerParty().setMgtNum(newMgtNum);
		req.setFranchiseId(franchiseId);

		// 품목 맵핑
		List<TaxInvoiceTradeLineItem> itemList = new ArrayList<>(lines.size());
		int idx = 1;
		for (TradeStatementLine l : lines) {
			TaxInvoiceTradeLineItem item = new TaxInvoiceTradeLineItem();

			final String lineDate = (l.getLineDate()).format(DateTimeFormatter.ofPattern("yyyyMMdd"));

			item.setPurchaseExpiry(lineDate); // 납품/거래일(정책에 따라 lineDate 사용 가능)

			String name = (l.getProductName() != null && !l.getProductName().isBlank())
					? l.getProductName()
					: (l.getDescription() != null ? l.getDescription() : "품목" + idx);
			item.setName(name);

			// 정보(Information): 필요시 출처/보정사유 등을 요약해 기입
			StringBuilder info = new StringBuilder();
			if (l.getSourceType() != null) {
				info.append(l.getSourceType());
			}
			if (l.getAdjustReason() != null) {
				if (info.length() > 0) {
					info.append("/");
				}
				info.append(l.getAdjustReason());
			}
			item.setInformation(info.toString());

			// TaxType = 1 : 과세
			int royalty = Optional.ofNullable(l.getHearingAidRoyalty()).orElse(0)
					* l.getQuantity() / 11 * 10;
			int royaltyTax = BigDecimal.valueOf(royalty)
					.multiply(BigDecimal.valueOf(0.1))
					.setScale(0, RoundingMode.DOWN)
					.intValue();

			Integer qty = Objects.nonNull(l.getQuantity()) ? l.getQuantity() : 0;

			Long unitPrice = Objects.nonNull(l.getUnitPrice()) ?
					l.getUnitPrice() - (royalty / qty) - (royaltyTax / qty) : 0L;

			Long supply = Objects.nonNull(l.getSupplyAmount()) ? l.getSupplyAmount() : 0L;

			Long tax = taxType != 1
					? 0L
					: Objects.nonNull(l.getTaxAmount()) ? l.getTaxAmount() - royaltyTax : 0L;

			Long amount = taxType != 1
					? supply
					: Objects.nonNull(l.getAmount()) ? l.getAmount() : supply + tax;

			item.setChargeableUnit(String.valueOf(qty));
			item.setUnitPrice(String.valueOf(unitPrice));
			item.setAmount(String.valueOf(supply));
			item.setTax(String.valueOf(tax));
			item.setDescription(""); // 필요 시 라인 비고

			itemList.add(item);
			idx++;
		}
		req.setTradeLineItems(itemList);

		return req;
	}

	private long safeSumLong(List<TradeStatementLine> lines,
			Function<TradeStatementLine, Long> getter, Boolean isTax) {
		long sum = 0L;
		for (TradeStatementLine l : lines) {
			Long v = getter.apply(l);

			if (v != null) {
				// 세금 합 계산의 경우 중복 로열티 금액 제거
				//
				if (Objects.nonNull(l.getHearingAidRoyalty()) && isTax) {
					v = v - ((l.getHearingAidRoyalty() / 11) * l.getQuantity());
				}

				sum += v;
			}
		}
		return sum;
	}

	private InvoicePartyReq buildInvoiceParty(int franchiseId) {
		Franchise franchiseDetail = franchiseMapper.getFranchiseDetail(franchiseId);

		FranchiseBarobill barobillInfo = taxInvoiceMapper.getBrobillInfoFromFranchise(franchiseId);

		if (barobillInfo == null) {
			throw new CommonException(ExceptionCode.NO_BAROBILL_FRANCHISE,
					" (" + franchiseDetail.getCenterName() + ")");
		}

		InvoicePartyReq req = new InvoicePartyReq();

		TransactionStatementBasic transactionStatementBasic = tradeStatementMapper.getTransactionStatementBasicInfo();

		req.setBizClass("의료기기 도소매");
		req.setBizType("도매 및 소매업");
		req.setAddr(
				Objects.toString(franchiseDetail.getAddress1(), "") + " " +
						Objects.toString(franchiseDetail.getAddress2(), "")
		);
		req.setCeoName(franchiseDetail.getName());

		req.setEmail(franchiseDetail.getEmail());
		req.setCorpName(franchiseDetail.getDocumentCenterName());
		req.setContactName(barobillInfo.getBarobillContactName());
		req.setCorpNum(franchiseDetail.getRegistrationNumber().replaceAll("-", ""));
		req.setContactID(barobillInfo.getBarobillContactId());
		req.setTel(franchiseDetail.getPhone());

//		본사의 경우 가맹점 정보가 아닌 명세서 basic 정보에서 가져옴
		if (franchiseId == 9999) {
			req.setContactName(transactionStatementBasic.getManagerName());
			req.setBizClass(transactionStatementBasic.getBusinessItem());   // 종목 → bizClass(종목)
			req.setBizType(transactionStatementBasic.getBusinessType());    // 업태 → bizType(업태)
			req.setTel(transactionStatementBasic.getConnectNo());
			req.setAddr(transactionStatementBasic.getCompanyAddress());
			req.setCorpName(transactionStatementBasic.getCompanyName());
			req.setCeoName(transactionStatementBasic.getRepresentativeName());
			req.setCorpNum(transactionStatementBasic.getBusinessNumber().replaceAll("-", ""));
		}

		return req;
	}


	//	 설정에서 세금 계산 발급일 조회
	public int getTaxIssueDate() {

		return taxInvoiceMapper.getTaxIssueDate();
	}

	private TaxInvoice buildTaxInvoiceFromReq(RegistTaxInvoiceReq req) {
		TaxInvoice invoice = new TaxInvoice();

		// 기본 정보
		invoice.setIssueDirection(req.getIssueDirection());
		invoice.setTaxInvoiceType(req.getTaxInvoiceType());
		invoice.setModifyCode(req.getModifyCode());
		invoice.setTaxType(req.getTaxType());
		invoice.setTaxCalcType(req.getTaxCalcType());
		invoice.setPurposeType(req.getPurposeType());
		invoice.setWriteDate(req.getWriteDate());

		invoice.setAmountTotal(req.getAmountTotal());
		invoice.setTaxTotal(req.getTaxTotal());
		invoice.setTotalAmount(req.getTotalAmount());
		invoice.setCash(req.getCash());
		invoice.setChkBill(req.getChkBill());
		invoice.setNote(req.getNote());
		invoice.setCredit(req.getCredit());

		invoice.setRemark1(req.getRemark1());
		invoice.setRemark2(req.getRemark2());
		invoice.setRemark3(req.getRemark3());

		invoice.setKwon(req.getKwon());
		invoice.setHo(req.getHo());
		invoice.setSerialNum(req.getSerialNum());

		// 공급자, 공급받는자, 수탁자 정보
		invoice.setInvoicerParty(toInvoiceParty(req.getInvoicerParty()));
		invoice.setInvoiceeParty(toInvoiceParty(req.getInvoiceeParty()));
		if (req.getBrokerParty() != null) {
			invoice.setBrokerParty(toInvoiceParty(req.getBrokerParty()));
		}

		// 품목 리스트
		ArrayOfTaxInvoiceTradeLineItem items = new ArrayOfTaxInvoiceTradeLineItem();
		items.getTaxInvoiceTradeLineItem().addAll(req.getTradeLineItems());
		invoice.setTaxInvoiceTradeLineItems(items);

		return invoice;
	}

	public InvoiceParty toInvoiceParty(InvoicePartyReq req) {
		InvoiceParty p = new InvoiceParty();
		p.setCorpNum(req.getCorpNum());
		p.setTaxRegID(req.getTaxRegID());
		p.setCorpName(req.getCorpName());
		p.setCEOName(req.getCeoName());
		p.setAddr(req.getAddr());
		p.setBizClass(req.getBizClass());
		p.setBizType(req.getBizType());
		p.setContactID(req.getContactID());
		p.setContactName(req.getContactName());
		p.setTEL(req.getTel());
		p.setHP(req.getHp());
		p.setEmail(req.getEmail());
		p.setMgtNum(req.getMgtNum());
		return p;
	}

	public static String generateMgtNum(int franchiseId) {
		String datePart = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
		String randomPart = generateRandomAlphaNumeric(6); // 예: A3X1F9
		return datePart + "_" + franchiseId + "_" + randomPart;
	}

	private static String generateRandomAlphaNumeric(int length) {
		String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
		StringBuilder sb = new StringBuilder();
		Random random = new SecureRandom();

		for (int i = 0; i < length; i++) {
			sb.append(chars.charAt(random.nextInt(chars.length())));
		}

		return sb.toString();
	}


}
