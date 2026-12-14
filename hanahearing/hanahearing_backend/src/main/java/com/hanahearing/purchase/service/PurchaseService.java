package com.hanahearing.purchase.service;

import com.hanahearing.domain.Purchase;
import com.hanahearing.domain.SalesPurchaseHistory;
import com.hanahearing.domain.enums.PurchaseType;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.purchase.dto.PurchaseDetailResponse;
import com.hanahearing.purchase.dto.PurchaseRequest;
import com.hanahearing.purchase.dto.PurchaseResponse;
import com.hanahearing.purchase.dto.PurchaseResponseData;
import com.hanahearing.purchase.dto.SalesPurchaseHistoryData;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.purchase.mapper.PurchaseMapper;
import com.hanahearing.purchase.mapper.SalesPurchaseHistoryMapper;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PurchaseService {

	private static final Map<String, String> PURCHASE_LIST_SORT = Map.of(
			"purchaseName", ListSortUtils.text("p.purchase_name"),
			"purchaseType", "p.purchase_type",
			"totalAmount", "p.total_amount",
			"occurredAt", "p.occurred_at");

	private final PurchaseMapper purchaseMapper;
	private final SalesPurchaseHistoryMapper salesPurchaseHistoryMapper;

	public Long savePurchase(PurchaseRequest request) {
		Purchase purchase = fromDTO(request);
		purchaseMapper.insert(purchase);

		String purchaseTypeStr = PurchaseType.fromCode(request.getPurchaseType()).getLabel();

		// 매출입 이력 insert
		SalesPurchaseHistory history = SalesPurchaseHistory.builder()
				.franchiseId(request.getFranchiseId())
				.type(1)
				.details(purchaseTypeStr)
				.content(request.getContent())
				.refTableName("purchase")
				.refTablePk(purchase.getPurchaseId())
				.occurredAt(request.getOccurredAt())
				.totalAmount(request.getTotalAmount())
				.registeredBy(request.getRegisteredBy())
				.build();

		salesPurchaseHistoryMapper.insert(history);
		return purchase.getPurchaseId();
	}


	public Long updatePurchase(Long purchaseId, PurchaseRequest request) {

		Purchase purchase = fromDTO(request);

		// 매입 정보 가져오기
		PurchaseDetailResponse purchaseData = purchaseMapper.findPurchaseInfoById(purchaseId);
		if (purchaseData == null) {
			throw new CommonException(ExceptionCode.NO_PURCHASE_DATA);
		}

		purchaseMapper.updatePurchase(purchaseId, purchase);

		// 매입 히스토리 가져오기
		SalesPurchaseHistoryData data = salesPurchaseHistoryMapper.findPurchaseHistoryAsRef(purchaseId);
		if (data == null) {
			throw new CommonException(ExceptionCode.NO_PURCHASE_HISTORY_DATA);
		}

		String purchaseTypeStr = PurchaseType.fromCode(request.getPurchaseType()).getLabel();

		// 해당 매입 이력 수정
		salesPurchaseHistoryMapper.updateHistory(data.getSalesPurchaseHistoryId(), purchaseTypeStr,
				request.getContent(), request.getTotalAmount(), request.getOccurredAt());
		return purchaseId;
	}

	public PurchaseDetailResponse findPurchaseById(Long purchaseId) {
		PurchaseDetailResponse purchaseData = purchaseMapper.findPurchaseInfoById(purchaseId);
		if (purchaseData == null) {
			throw new CommonException(ExceptionCode.NO_PURCHASE_DATA);
		}
		return purchaseData;
	}

	public Long deletePurchase(Long purchaseId) {
		PurchaseDetailResponse purchaseData = purchaseMapper.findPurchaseInfoById(purchaseId);
		if (purchaseData == null) {
			throw new CommonException(ExceptionCode.NO_PURCHASE_DATA);
		}
		purchaseMapper.updatePurchaseAsDeleted(purchaseId);

		// 매입 히스토리 가져오기
		SalesPurchaseHistoryData data = salesPurchaseHistoryMapper.findPurchaseHistoryAsRef(purchaseId);
		if (data == null) {
			throw new CommonException(ExceptionCode.NO_PURCHASE_HISTORY_DATA);
		}

		// 해당 매입 이력 수정
		salesPurchaseHistoryMapper.updateHistoryAsDeleted(data.getSalesPurchaseHistoryId());

		return purchaseId;
	}


	public PurchaseResponse findFiltered(Integer franchiseId, Integer purchaseType, LocalDate start,
			LocalDate end, int size, int offset, Boolean hearingAidInclude, Boolean hearingAidExclude,
			String sortBy, String sortDir) {

		String orderBy = ListSortUtils.resolveOrderBy(
				sortBy,
				sortDir,
				PURCHASE_LIST_SORT,
				"p.occurred_at DESC, p.purchase_id DESC");

		List<PurchaseResponseData> datas = purchaseMapper.findFiltered(franchiseId, purchaseType, start,
				end, size, offset, hearingAidInclude, hearingAidExclude, orderBy);

		for (PurchaseResponseData data : datas) {
			Integer code = data.getPurchaseType();
			if (code != null) {
				try {
					data.setPurchaseTypeName(PurchaseType.fromCode(code).getLabel());
				} catch (IllegalArgumentException e) {
					data.setPurchaseTypeName("알 수 없음");
				}
			} else {
				data.setPurchaseTypeName("없음");
			}
		}

		Long total = purchaseMapper.countFiltered(franchiseId, purchaseType, start, end,
				hearingAidInclude, hearingAidExclude);

		return new PurchaseResponse(datas, total);
	}

	Purchase fromDTO(PurchaseRequest request) {

		PurchaseType enumValue = PurchaseType.fromCode(request.getPurchaseType());
		String purchaseTypeStr = enumValue.getLabel();

		return Purchase.builder()
				.franchiseId(request.getFranchiseId())
				.purchaseName(request.getPurchaseName())
				.purchaseType(request.getPurchaseType())
				.content(request.getContent())
				.totalAmount(request.getTotalAmount())
				.occurredAt(request.getOccurredAt())
				.registeredBy(request.getRegisteredBy())
				.createdAt(LocalDate.now().atStartOfDay()).build();

	}

}