package com.hanahearing_mobile.home.service;

import com.hanahearing_mobile.auth.mapper.MoAppCodeAuthMapper;
import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import com.hanahearing_mobile.home.dto.NextReserveRow;
import com.hanahearing_mobile.home.dto.response.GetHomeHearingAidSummaryResponse;
import com.hanahearing_mobile.home.dto.response.GetHomeSummaryResponse;
import com.hanahearing_mobile.home.mapper.HomeMapper;
import com.hanahearing_mobile.home.policy.InsuranceBenefitReapplyPolicy;
import com.hanahearing_mobile.myhearing.dto.response.CustomerJourneyFocusRow;
import com.hanahearing_mobile.myhearing.dto.response.HearingAidDeviceRow;
import com.hanahearing_mobile.myhearing.mapper.MyHearingMapper;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** 홈 요약 — 다음 예약·보험 문서함 건수 */
@Service
@RequiredArgsConstructor
public class HomeService {

	private static final Map<Long, String> RESERVE_PURPOSE_LABELS = Map.ofEntries(
			Map.entry(1L, "일반-일반"),
			Map.entry(2L, "일반-신규상담"),
			Map.entry(3L, "일반-착용"),
			Map.entry(4L, "일반-착용검사"),
			Map.entry(5L, "수리"),
			Map.entry(6L, "출장"),
			Map.entry(7L, "일반-구매"),
			Map.entry(8L, "일반-기록상담"),
			Map.entry(9L, "일반-실이측정"),
			Map.entry(10L, "일반-정기관리"),
			Map.entry(11L, "소리조절"));

	private final MoAppCodeAuthMapper moAppCodeAuthMapper;
	private final HomeMapper homeMapper;
	private final MyHearingMapper myHearingMapper;

	@Transactional(readOnly = true)
	public GetHomeSummaryResponse getHomeSummary(String code) {
		Long customerId = moAppCodeAuthMapper.selectCustomerIdByCode(code);
		if (customerId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}

		NextReserveRow nextReserve = homeMapper.selectNextReserveByCustomerId(customerId);
		Long daysUntil = null;
		String reservePurposeLabel = null;

		if (nextReserve != null && nextReserve.getReserveAt() != null) {
			daysUntil = ChronoUnit.DAYS.between(
					LocalDate.now(),
					nextReserve.getReserveAt().toLocalDate());
			reservePurposeLabel = resolvePurposeLabel(nextReserve.getPurpose());
		}

		long documentCount = homeMapper.countInsuranceDocumentsByCustomerId(customerId);

		return GetHomeSummaryResponse.builder()
				.nextReserveAt(nextReserve != null ? nextReserve.getReserveAt() : null)
				.daysUntil(daysUntil)
				.reservePurposeLabel(reservePurposeLabel)
				.documentCount(documentCount)
				.build();
	}

	@Transactional(readOnly = true)
	public GetHomeHearingAidSummaryResponse getHearingAidSummary(String code) {
		Long customerId = moAppCodeAuthMapper.selectCustomerIdByCode(code);
		if (customerId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}

		LocalDate today = LocalDate.now();
		var journeyFocus = myHearingMapper.selectCustomerJourneyFocusByCustomerId(customerId);
		var deviceRows = myHearingMapper.selectHearingAidDevicesByCustomerId(customerId);
		var benefitRows = homeMapper.selectInsuranceBenefitRowsByCustomerId(customerId);

		GetHomeHearingAidSummaryResponse.GetHomeHearingAidSummaryResponseBuilder builder =
				GetHomeHearingAidSummaryResponse.builder();

		// 홈 보증 만료 예정 카드는 customer_journey_focus 대표 앵커 기준으로 노출한다.
		var representativeDevice = resolveRepresentativeDevice(deviceRows, journeyFocus);
		if (representativeDevice != null) {
			LocalDate warrantyExpiringDate = resolveWarrantyExpiringDate(
					representativeDevice.getPurchaseDate(),
					representativeDevice.getWarrantyPeriodMonths());
			Long warrantyExpiringDaysUntil = warrantyExpiringDate == null
					? null
					: ChronoUnit.DAYS.between(today, warrantyExpiringDate);

			builder.warrantyExpiringProductName(representativeDevice.getProductName())
					.warrantyExpiringDaysUntil(warrantyExpiringDaysUntil)
					.warrantyExpiringDate(warrantyExpiringDate);
		}

		InsuranceBenefitReapplyPolicy.findNextReapply(benefitRows, today).ifPresent(next -> {
			builder.benefitReapplyEligibleDate(next.getEligibleDate())
					.benefitReapplyDaysUntil(next.getDaysUntil());
		});

		return builder.build();
	}

	private String resolvePurposeLabel(Long purpose) {
		if (purpose == null) {
			return null;
		}
		return RESERVE_PURPOSE_LABELS.getOrDefault(purpose, "");
	}

	private LocalDate resolveWarrantyExpiringDate(
			LocalDate purchaseDate, Integer warrantyPeriodMonths) {
		if (purchaseDate == null || warrantyPeriodMonths == null || warrantyPeriodMonths <= 0) {
			return null;
		}
		return purchaseDate.plusMonths(warrantyPeriodMonths);
	}

	private HearingAidDeviceRow resolveRepresentativeDevice(
			List<HearingAidDeviceRow> deviceRows,
			CustomerJourneyFocusRow journeyFocus) {
		if (deviceRows == null || deviceRows.isEmpty()) {
			return null;
		}
		if (journeyFocus != null) {
			Long focusSaleId = journeyFocus.getSaleId();
			Long focusExperienceId = journeyFocus.getExperienceId();
			var focusedDevice = deviceRows.stream()
					.filter(row -> matchesJourneyFocus(row, focusSaleId, focusExperienceId))
					.findFirst();
			if (focusedDevice.isPresent()) {
				return focusedDevice.get();
			}
		}
		return deviceRows.stream()
				.filter(row -> Boolean.TRUE.equals(row.getUseFlag()) && hasWarrantyData(row))
				.findFirst()
				.or(() -> deviceRows.stream().filter(this::hasWarrantyData).findFirst())
				.or(() -> deviceRows.stream().filter(row -> Boolean.TRUE.equals(row.getUseFlag())).findFirst())
				.orElse(deviceRows.get(0));
	}

	private boolean hasWarrantyData(HearingAidDeviceRow row) {
		return row != null
				&& row.getPurchaseDate() != null
				&& row.getWarrantyPeriodMonths() != null
				&& row.getWarrantyPeriodMonths() > 0;
	}

	private boolean matchesJourneyFocus(
			HearingAidDeviceRow row,
			Long focusSaleId,
			Long focusExperienceId) {
		if (row == null) {
			return false;
		}
		if (focusSaleId != null && focusSaleId.equals(row.getSaleId())) {
			return true;
		}
		return focusExperienceId != null
				&& focusExperienceId.equals(row.getExperienceId());
	}
}
