package com.hanahearing_mobile.myhearing.service;

import com.hanahearing_mobile.auth.mapper.MoAppCodeAuthMapper;
import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import com.hanahearing_mobile.home.mapper.HomeMapper;
import com.hanahearing_mobile.myhearing.dto.response.AudiogramResponse;
import com.hanahearing_mobile.myhearing.dto.response.DynamicStatResponse;
import com.hanahearing_mobile.myhearing.dto.response.DynamicStatResponse.DynamicStatItem;
import com.hanahearing_mobile.myhearing.dto.response.DynamicStatResponse.DynamicStatSection;
import com.hanahearing_mobile.myhearing.dto.response.EmaMonthlyReportRoundRow;
import com.hanahearing_mobile.myhearing.dto.response.EmaMonthlyReportY3Row;
import com.hanahearing_mobile.myhearing.dto.response.EmaSpeechRoundAnswerRow;
import com.hanahearing_mobile.myhearing.dto.response.GetMyHearingClaimResponse;
import com.hanahearing_mobile.myhearing.dto.response.GetMyHearingDevicesResponse;
import com.hanahearing_mobile.myhearing.dto.response.GetMyHearingWarrantyDetailResponse;
import com.hanahearing_mobile.myhearing.dto.response.MonthlyReportResponse;
import com.hanahearing_mobile.myhearing.dto.response.MyHearingWarrantyRepairItemResponse;
import com.hanahearing_mobile.myhearing.dto.response.MyHearingWarrantyRepairRow;
import com.hanahearing_mobile.myhearing.dto.response.SpeechUnderstandingResponse;
import com.hanahearing_mobile.myhearing.dto.response.StatConfigRow;
import com.hanahearing_mobile.myhearing.dto.response.StatItemRow;
import com.hanahearing_mobile.myhearing.mapper.MyHearingMapper;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** 내 청력·보청기 — JWT code → customerId → PC와 동일 audiogram 조회 */
@Service
@RequiredArgsConstructor
public class MyHearingService {

	private final MoAppCodeAuthMapper moAppCodeAuthMapper;
	private final MyHearingMapper myHearingMapper;
	private final HomeMapper homeMapper;

	private static final int COUNT_TOP_LIMIT = 4;

	@Transactional(readOnly = true)
	public AudiogramResponse getDefaultAudiogram(String code) {
		Long customerId = moAppCodeAuthMapper.selectCustomerIdByCode(code);
		if (customerId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}
		return myHearingMapper.selectDefaultAudiogramByCustomerId(customerId);
	}

	@Transactional(readOnly = true)
	public SpeechUnderstandingResponse getSpeechUnderstanding(String code) {
		Long customerId = moAppCodeAuthMapper.selectCustomerIdByCode(code);
		if (customerId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}
		List<EmaSpeechRoundAnswerRow> rows = myHearingMapper.selectEmaSpeechRoundAnswers(code);
		return EmaSpeechUnderstandingCalculator.calculate(rows);
	}

	@Transactional(readOnly = true)
	public MonthlyReportResponse getMonthlyReport(String code, YearMonth yearMonth) {
		Long customerId = moAppCodeAuthMapper.selectCustomerIdByCode(code);
		if (customerId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}

		YearMonth target = yearMonth != null ? yearMonth : YearMonth.now();
		LocalDate startDate = target.atDay(1);
		LocalDate endDate = target.atEndOfMonth();
		YearMonth previousMonth = target.minusMonths(1);
		LocalDate previousStart = previousMonth.atDay(1);
		LocalDate previousEnd = previousMonth.atEndOfMonth();

		List<EmaMonthlyReportRoundRow> currentRounds =
				myHearingMapper.selectEmaMonthlyReportRounds(code, startDate, endDate);
		List<EmaMonthlyReportY3Row> currentY3 =
				myHearingMapper.selectEmaMonthlyReportY3Items(code, startDate, endDate);
		List<EmaMonthlyReportRoundRow> previousRounds =
				myHearingMapper.selectEmaMonthlyReportRounds(code, previousStart, previousEnd);

		return MonthlyReportCalculator.calculate(target, currentRounds, currentY3, previousRounds);
	}

	@Transactional(readOnly = true)
	public DynamicStatResponse getDynamicStatData(String code, YearMonth yearMonth) {
		Long customerId = moAppCodeAuthMapper.selectCustomerIdByCode(code);
		if (customerId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}

		YearMonth target = yearMonth != null ? yearMonth : YearMonth.now();
		LocalDate startDate = target.atDay(1);
		LocalDate endDate = target.atEndOfMonth();

		List<StatConfigRow> configs = myHearingMapper.selectActiveStatConfigs();

		List<DynamicStatSection> sections = configs.stream().map(config -> {
			List<StatItemRow> rawItems = myHearingMapper.selectDynamicStatItems(
					code, startDate, endDate,
					config.getGroupQuestionId(),
					config.getTargetQuestionId(),
					config.getStatType());

			List<DynamicStatItem> items = "COUNT".equals(config.getStatType())
					? buildCountItems(rawItems)
					: buildAvgItems(rawItems);

			return DynamicStatSection.builder()
					.statConfigId(config.getStatConfigId())
					.statName(config.getStatName())
					.statType(config.getStatType())
					.priority(config.getPriority())
					.items(items)
					.build();
		}).toList();

		return new DynamicStatResponse(sections);
	}

	private List<DynamicStatItem> buildAvgItems(List<StatItemRow> rows) {
		return rows.stream().map(row -> DynamicStatItem.builder()
				.label(row.getGroupLabel())
				.score(row.getAvgValue())
				.count(row.getResponseCount())
				.barPercent(row.getAvgValue() != null
						? (int) Math.round(row.getAvgValue() / 5.0 * 100) : 0)
				.build()).toList();
	}

	private List<DynamicStatItem> buildCountItems(List<StatItemRow> rows) {
		int maxCount = rows.stream()
				.mapToInt(r -> r.getResponseCount() != null ? r.getResponseCount() : 0)
				.max().orElse(1);
		return rows.stream()
				.limit(COUNT_TOP_LIMIT)
				.map(row -> DynamicStatItem.builder()
						.label(row.getGroupLabel())
						.score(null)
						.count(row.getResponseCount())
						.barPercent(maxCount > 0
								? (int) Math.round((double) row.getResponseCount() / maxCount * 100) : 0)
						.build()).toList();
	}

	@Transactional(readOnly = true)
	public GetMyHearingDevicesResponse getDevices(String code) {
		Long customerId = moAppCodeAuthMapper.selectCustomerIdByCode(code);
		if (customerId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}

		LocalDate today = LocalDate.now();
		var deviceRows = myHearingMapper.selectHearingAidDevicesByCustomerId(customerId);
		var subsidyRow = myHearingMapper.selectLatestInsuranceSubsidyByCustomerId(customerId);
		var benefitRows = homeMapper.selectInsuranceBenefitRowsByCustomerId(customerId);

		return GetMyHearingDevicesResponse.builder()
				.devices(MyHearingDeviceAssembler.toDeviceResponses(deviceRows, today))
				.subsidySummary(
						MyHearingDeviceAssembler.toSubsidySummary(subsidyRow, benefitRows, today))
				.build();
	}

	@Transactional(readOnly = true)
	public GetMyHearingClaimResponse getClaim(String code, Long saleId) {
		Long customerId = moAppCodeAuthMapper.selectCustomerIdByCode(code);
		if (customerId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}

		LocalDate today = LocalDate.now();
		var claimRow = myHearingMapper.selectInsuranceClaimDetailByCustomerId(customerId, saleId);
		var benefitRows = homeMapper.selectInsuranceBenefitRowsByCustomerId(customerId);
		var audiogram = myHearingMapper.selectDefaultAudiogramByCustomerId(customerId);

		return MyHearingClaimAssembler.assemble(claimRow, benefitRows, audiogram, today);
	}

	@Transactional(readOnly = true)
	public GetMyHearingWarrantyDetailResponse getWarrantyDetail(
			String code, Long customerHearingAidId) {
		Long customerId = moAppCodeAuthMapper.selectCustomerIdByCode(code);
		if (customerId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}

		LocalDate today = LocalDate.now();
		var deviceRows = myHearingMapper.selectHearingAidDevicesByCustomerId(customerId);
		var targetDevice =
				deviceRows.stream()
						.filter(row -> row.getCustomerHearingAidId() != null)
						.filter(row -> row.getCustomerHearingAidId().equals(customerHearingAidId))
						.findFirst()
						.map(row -> MyHearingDeviceAssembler.toDeviceResponse(row, today))
						.orElseThrow(() -> new CommonException(CommonExceptionCode.INVALID_REQUEST));
		var repairRows =
				myHearingMapper.selectWarrantyRepairsByCustomerHearingAidId(
						customerId, customerHearingAidId);

		return GetMyHearingWarrantyDetailResponse.builder()
				.device(targetDevice)
				.repairs(repairRows.stream().map(this::toWarrantyRepairItem).toList())
				.build();
	}

	/** 보증 관리 목록은 고객이 이해하기 쉬운 제목/비용 라벨로 재가공한다. */
	private MyHearingWarrantyRepairItemResponse toWarrantyRepairItem(
			MyHearingWarrantyRepairRow row) {
		String title =
				row.getContent() != null && !row.getContent().isBlank()
						? row.getContent()
						: resolveRepairTypeLabel(row.getRepairType());
		String paymentLabel = resolvePaymentLabel(row.getPaymentType(), title);

		return MyHearingWarrantyRepairItemResponse.builder()
				.repairId(row.getRepairId())
				.title(title)
				.franchiseName(row.getFranchiseName())
				.repairDate(row.getRepairDate())
				.paymentLabel(paymentLabel)
				.build();
	}

	private String resolveRepairTypeLabel(String repairType) {
		if ("FACTORY".equals(repairType)) {
			return "제조사 수리";
		}
		if ("INHOUSE".equals(repairType)) {
			return "자사 수리";
		}
		return "수리 / AS";
	}

	/** 정기 점검처럼 무상 접수라도 고객에게는 '무료'가 더 자연스럽게 보인다. */
	private String resolvePaymentLabel(String paymentType, String title) {
		if ("FREE".equals(paymentType)) {
			return title.contains("점검") ? "무료" : "무상 (보증)";
		}
		if ("PAID".equals(paymentType)) {
			return "유상";
		}
		if ("TBD".equals(paymentType)) {
			return "제조사 상담 후 결정";
		}
		return "-";
	}
}
