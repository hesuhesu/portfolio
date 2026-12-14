package com.hanahearing.purchase.mapper;

import com.hanahearing.domain.Purchase;
import com.hanahearing.purchase.dto.PurchaseDetailResponse;
import com.hanahearing.purchase.dto.PurchaseResponseData;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface PurchaseMapper {

	Long insert(Purchase purchase);

	List<PurchaseResponseData> findFiltered(
			@Param("franchiseId") Integer franchiseId,
			@Param("purchaseType") Integer purchaseType,
			@Param("startDate") LocalDate startDate,
			@Param("endDate") LocalDate endDate,
			@Param("size") int size,
			@Param("offset") int offset,
			@Param("hearingAidInclude") Boolean hearingAidInclude,
			@Param("hearingAidExclude") Boolean hearingAidExclude,
			@Param("orderBy") String orderBy
	);

	PurchaseDetailResponse findPurchaseInfoById(
			@Param("purchaseId") Long purchaseId
	);

	void updatePurchase(@Param("purchaseId") Long purchaseId, @Param("purchase") Purchase purchase);

	void updatePurchaseAsDeleted(@Param("purchaseId") Long purchaseId);

	void deletePurchaseByOrdersId(@Param("ordersId") Long ordersId);

	Long findPurchaseIdByOrdersId(@Param("ordersId") Long ordersId);

	Long countFiltered(
			@Param("franchiseId") Integer franchiseId,
			@Param("purchaseType") Integer purchaseType,
			@Param("startDate") LocalDate startDate,
			@Param("endDate") LocalDate endDate,
			@Param("hearingAidInclude") Boolean hearingAidInclude,
			@Param("hearingAidExclude") Boolean hearingAidExclude
	);

	Long getLastInsertId();
}
