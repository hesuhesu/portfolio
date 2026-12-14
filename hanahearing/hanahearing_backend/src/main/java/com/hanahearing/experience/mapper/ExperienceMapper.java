package com.hanahearing.experience.mapper;

import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.experience.dto.model.ExperienceAcceptanceData;
import com.hanahearing.experience.dto.model.ExperienceCalendarData;
import com.hanahearing.experience.dto.model.ExperienceCardData;
import com.hanahearing.experience.dto.model.ExperienceDetailData;
import com.hanahearing.experience.dto.model.ExperienceDetailItemData;
import com.hanahearing.experience.dto.model.ExperienceFileData;
import com.hanahearing.experience.dto.model.ExperiencePresaleItemData;
import com.hanahearing.experience.dto.model.InsertExperienceItemData;
import com.hanahearing.experience.dto.model.UpdateExperienceItemData;
import com.hanahearing.experience.dto.request.GetExperienceCalendarReq;
import com.hanahearing.experience.dto.request.InsertExperienceReq;
import com.hanahearing.experience.dto.request.UpdateExperienceReq;
import com.hanahearing.van.dto.model.PaymentItemData;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ExperienceMapper {

	List<ExperienceCalendarData> getExperienceCalendar(GetExperienceCalendarReq req);

	ExperienceDetailData getExperienceDetail(Long experienceId);

	List<ExperienceCardData> getExperienceForCustomerMiddleCard(GetCustomerMiddleCardReq req);

	List<PaymentItemData> getExperiencePaymentItemByExperienceId(Long experienceId);

	List<ExperienceFileData> getExperienceFile(Long experienceId);

	Long insertExperience(InsertExperienceReq req);

	Long insertExperienceAcceptance(ExperienceAcceptanceData experienceAcceptance);

	Long updateExperience(UpdateExperienceReq req, boolean paidFlag);

	Long insertExperienceFile(Long experienceId, String url, String key, String orgName,
			String fileType);

	Long deleteExperienceFile(Long experienceFileId);

	Long updateExperiencePaidStatus(Long experienceId, LocalDate now);

	Long updateExperienceCanceledStatus(Long experienceId, LocalDate now);

	Long updateExperienceRetrieveStatus(Long experienceId, LocalDate now);

	Long updateExperienceSaleStatus(Long experienceId, LocalDate now);

	Long updateExperienceSaleAmount(Long experienceId, Long saleAmount);

	// experience_detail 관련 메서드
	Long insertExperienceDetailList(List<InsertExperienceItemData> itemDataList);

	Long insertExperienceDetailItem(InsertExperienceItemData item);

	Long updateExperienceDetailItem(UpdateExperienceItemData item);

	void deleteExperienceDetailItemByExperienceDetailId(
			@Param("experienceDetailId") Long experienceDetailId);

	void deleteExperienceDetails(Long experienceId);

	List<ExperienceDetailItemData> getExperienceDetailsByExperienceId(Long experienceId);

	Long updateExperienceDeliverStatus(@Param("experienceId") Long experienceId,
			@Param("deliverFlag") boolean deliverFlag,
			@Param("deliveredAt") LocalDateTime deliveredAt);

	ExperienceFileData getExperienceDeliverByExperienceId(Long experienceId);

	Long deleteExperienceDeliver(Long experienceId);

	ExperienceAcceptanceData getExperienceAcceptanceDataOne(Long experienceId);

	Long updateExperienceAcceptance(ExperienceAcceptanceData experienceAcceptance);

	void updateExperienceAcceptancePartial(ExperienceAcceptanceData experienceAcceptanceData);

	/** 구매계약서 PDF 최초 출력 시각 기록(이미 있으면 유지) */
	int markExperienceContractPdfPrinted(@Param("experienceId") Long experienceId);

	/** 인도완료증 PDF 최초 출력 시각 기록(이미 있으면 유지) */
	int markExperienceDeliverPdfPrinted(@Param("experienceId") Long experienceId);

	/** reconcile·출력 후처리용 고객 ID */
	Long selectCustomerIdByExperienceId(@Param("experienceId") Long experienceId);

	// 체험 선결제상품 관련
	List<ExperiencePresaleItemData> getExperiencePresaleList(
			@Param("franchiseId") Integer franchiseId,
			@Param("customerName") String customerName,
			@Param("productName") String productName,
			@Param("excludeExperienceDetailIds") List<Long> excludeExperienceDetailIds,
			@Param("limit") Integer limit,
			@Param("offset") Integer offset);

	Integer getExperiencePresaleCount(
			@Param("franchiseId") Integer franchiseId,
			@Param("customerName") String customerName,
			@Param("productName") String productName,
			@Param("excludeExperienceDetailIds") List<Long> excludeExperienceDetailIds);

	ExperienceDetailItemData getExperienceDetailItemData(Long experienceDetailId);

	void updateExperienceDetailInventoryId(
			@Param("experienceDetailId") Long experienceDetailId,
			@Param("inventoryId") Integer inventoryId);

	void updateExperienceDetailSide(
			@Param("experienceDetailId") Long experienceDetailId,
			@Param("side") String side);

	void clearExperienceDetailInventoryId(@Param("experienceDetailId") Long experienceDetailId);

	void clearExperienceDetailInventoryIdByExperienceId(@Param("experienceId") Long experienceId);

	Long findExperienceDetailIdByInventoryId(@Param("inventoryId") Integer inventoryId);

	Long getExperienceIdByExperienceDetailId(@Param("experienceDetailId") Long experienceDetailId);
}
