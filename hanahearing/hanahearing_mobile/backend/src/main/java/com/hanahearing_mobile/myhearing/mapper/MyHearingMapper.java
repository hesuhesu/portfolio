package com.hanahearing_mobile.myhearing.mapper;

import com.hanahearing_mobile.myhearing.dto.response.AudiogramResponse;
import com.hanahearing_mobile.myhearing.dto.response.CustomerJourneyFocusRow;
import com.hanahearing_mobile.myhearing.dto.response.EmaMonthlyReportRoundRow;
import com.hanahearing_mobile.myhearing.dto.response.EmaMonthlyReportY3Row;
import com.hanahearing_mobile.myhearing.dto.response.EmaSpeechRoundAnswerRow;
import com.hanahearing_mobile.myhearing.dto.response.HearingAidDeviceRow;
import com.hanahearing_mobile.myhearing.dto.response.InsuranceClaimDetailRow;
import com.hanahearing_mobile.myhearing.dto.response.InsuranceSubsidyRow;
import com.hanahearing_mobile.myhearing.dto.response.MyHearingWarrantyRepairRow;
import com.hanahearing_mobile.myhearing.dto.response.StatConfigRow;
import com.hanahearing_mobile.myhearing.dto.response.StatItemRow;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface MyHearingMapper {

	/** PC CustomerAudiogramMapper.getDefaultAudiogram — 최신 검사일 1건 */
	AudiogramResponse selectDefaultAudiogramByCustomerId(@Param("customerId") Long customerId);

	/** EMA 완료 회차별 착용·소음·들림 응답 (0차 연습 포함) */
	List<EmaSpeechRoundAnswerRow> selectEmaSpeechRoundAnswers(@Param("appCode") String appCode);

	/** EMA 월간 리포트 — 해당 월 완료 회차(1~4차) Q1~Y2 */
	List<EmaMonthlyReportRoundRow> selectEmaMonthlyReportRounds(
			@Param("appCode") String appCode,
			@Param("startDate") LocalDate startDate,
			@Param("endDate") LocalDate endDate);

	/** EMA 월간 리포트 — Y3 복수 응답 */
	List<EmaMonthlyReportY3Row> selectEmaMonthlyReportY3Items(
			@Param("appCode") String appCode,
			@Param("startDate") LocalDate startDate,
			@Param("endDate") LocalDate endDate);

	/** 보유 보청기 목록 — PC selectCustomerHearingAidList 확장 */
	List<HearingAidDeviceRow> selectHearingAidDevicesByCustomerId(
			@Param("customerId") Long customerId);

	/** 고객 대표 보청기 앵커 — customer_journey_focus */
	CustomerJourneyFocusRow selectCustomerJourneyFocusByCustomerId(
			@Param("customerId") Long customerId);

	/** 보증 관리 상세 — 보청기별 수리 / AS 이력 */
	List<MyHearingWarrantyRepairRow> selectWarrantyRepairsByCustomerHearingAidId(
			@Param("customerId") Long customerId,
			@Param("customerHearingAidId") Long customerHearingAidId);

	/** 급여 현황 — 최신 급여 대상 insurance_document 1건 */
	InsuranceSubsidyRow selectLatestInsuranceSubsidyByCustomerId(
			@Param("customerId") Long customerId);

	/** 급여 현황(/claim) — insurance_document 상세 + 서류 보유 여부 */
	InsuranceClaimDetailRow selectInsuranceClaimDetailByCustomerId(
			@Param("customerId") Long customerId, @Param("saleId") Long saleId);

	/** 통계 설정 — mo_config_ema_stat 활성 행 (priority 순) */
	List<StatConfigRow> selectActiveStatConfigs();

	/** config-driven 집계 — 고객별 + 월별 */
	List<StatItemRow> selectDynamicStatItems(
			@Param("appCode") String appCode,
			@Param("startDate") LocalDate startDate,
			@Param("endDate") LocalDate endDate,
			@Param("groupQuestionId") Long groupQuestionId,
			@Param("targetQuestionId") Long targetQuestionId,
			@Param("statType") String statType);
}
