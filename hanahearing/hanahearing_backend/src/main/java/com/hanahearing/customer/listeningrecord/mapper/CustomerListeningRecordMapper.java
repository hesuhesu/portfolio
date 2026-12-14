package com.hanahearing.customer.listeningrecord.mapper;

import com.hanahearing.customer.listeningrecord.dto.model.CustomerListeningRecordRoundRow;
import com.hanahearing.customer.listeningrecord.dto.model.CustomerListeningRecordSummaryRow;
import com.hanahearing.customer.listeningrecord.dto.model.ListeningRecordCardData;
import com.hanahearing.customer.mobileappcode.dto.MoAppCodeSummary;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface CustomerListeningRecordMapper {

	MoAppCodeSummary selectMoAppCodeByCustomerId(@Param("customerId") Long customerId);

	CustomerListeningRecordRoundRow selectLatestPracticeRoundByAppCodeId(
			@Param("appCodeId") Long appCodeId);

	List<CustomerListeningRecordRoundRow> selectPracticeRoundsByAppCodeIdAndDateRange(
			@Param("appCodeId") Long appCodeId,
			@Param("startDate") LocalDate startDate,
			@Param("endDate") LocalDate endDate);

	List<CustomerListeningRecordRoundRow> selectRoundsByAppCodeIdAndDateRange(
			@Param("appCodeId") Long appCodeId,
			@Param("startDate") LocalDate startDate,
			@Param("endDate") LocalDate endDate);

	List<CustomerListeningRecordRoundRow> selectScheduledSendTimesByDate(
			@Param("emaDate") LocalDate emaDate);

	boolean existsRoundByCustomerIdAndRoundId(
			@Param("customerId") Long customerId,
			@Param("emaRoundId") Long emaRoundId);

	List<CustomerListeningRecordSummaryRow> selectSummaryRowsByRoundId(
			@Param("emaRoundId") Long emaRoundId);

	String selectCommentByRoundId(@Param("emaRoundId") Long emaRoundId);

	String selectRecordUrlByRoundId(@Param("emaRoundId") Long emaRoundId);

	String selectCommentRecordUrlByRoundId(@Param("emaRoundId") Long emaRoundId);

	java.util.List<ListeningRecordCardData> selectListeningRecordCardsByCustomerId(
			@Param("customerId") Long customerId,
			@Param("keyword") String keyword);
}
