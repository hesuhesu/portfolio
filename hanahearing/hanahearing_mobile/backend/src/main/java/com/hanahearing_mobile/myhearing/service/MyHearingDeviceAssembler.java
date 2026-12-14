package com.hanahearing_mobile.myhearing.service;

import com.hanahearing_mobile.home.dto.InsuranceBenefitRow;
import com.hanahearing_mobile.home.policy.InsuranceBenefitReapplyPolicy;
import com.hanahearing_mobile.myhearing.dto.response.HearingAidDeviceResponse;
import com.hanahearing_mobile.myhearing.dto.response.HearingAidDeviceRow;
import com.hanahearing_mobile.myhearing.dto.response.InsuranceSubsidyRow;
import com.hanahearing_mobile.myhearing.dto.response.SubsidySummaryResponse;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;
import java.util.stream.Stream;

/** 보청기·급여 row → API 응답 조립 */
final class MyHearingDeviceAssembler {

	private MyHearingDeviceAssembler() {
	}

	static List<HearingAidDeviceResponse> toDeviceResponses(
			List<HearingAidDeviceRow> rows, LocalDate today) {
		if (rows == null || rows.isEmpty()) {
			return List.of();
		}
		return rows.stream()
				.map(row -> toDeviceResponse(row, today))
				.toList();
	}

	static HearingAidDeviceResponse toDeviceResponse(
			HearingAidDeviceRow row, LocalDate today) {
		LocalDate warrantyExpiresAt = resolveWarrantyExpiresAt(
				row.getPurchaseDate(), row.getWarrantyPeriodMonths());
		Long warrantyDaysUntil = warrantyExpiresAt == null
				? null
				: ChronoUnit.DAYS.between(today, warrantyExpiresAt);

		return HearingAidDeviceResponse.builder()
				.customerHearingAidId(row.getCustomerHearingAidId())
				.side(row.getSide())
				.sideLabel(resolveSideLabel(row.getSide()))
				.productDisplayName(buildProductDisplayName(
						row.getManufacturerName(), row.getProductName()))
				.typeLabel(buildTypeLabel(
						row.getHearingAidTypeName(), row.getHearingAidTypeKorName()))
				.purchaseDate(row.getPurchaseDate())
				.franchiseName(blankToNull(row.getFranchiseName()))
				.warrantyExpiresAt(warrantyExpiresAt)
				.warrantyDaysUntil(warrantyDaysUntil)
				.repairCount(row.getRepairCount() != null ? row.getRepairCount() : 0)
				.latestRepairDate(row.getLatestRepairDate())
				.saleId(row.getSaleId())
				.hasPurchaseContract(Boolean.TRUE.equals(row.getHasPurchaseContract()))
				.hasDeliveryCertificate(Boolean.TRUE.equals(row.getHasDeliveryCertificate()))
				.build();
	}

	static SubsidySummaryResponse toSubsidySummary(
			InsuranceSubsidyRow subsidyRow,
			List<InsuranceBenefitRow> benefitRows,
			LocalDate today) {
		if (subsidyRow == null) {
			return null;
		}

		Integer activeClaimStep = resolveActiveClaimStep(subsidyRow);
		String statusLabel = activeClaimStep != null
				? "급여 신청 " + activeClaimStep + "단계 진행 중"
				: "급여 신청 완료";

		SubsidySummaryResponse.SubsidySummaryResponseBuilder builder =
				SubsidySummaryResponse.builder()
						.activeClaimStep(activeClaimStep)
						.statusLabel(statusLabel)
						.receivedAmount(subsidyRow.getDelegateAmount());

		InsuranceBenefitReapplyPolicy.findNextReapply(benefitRows, today)
				.ifPresent(next -> builder
						.reapplyEligibleDate(next.getEligibleDate())
						.reapplyDaysUntil(next.getDaysUntil()));

		return builder.build();
	}

	private static LocalDate resolveWarrantyExpiresAt(
			LocalDate purchaseDate, Integer warrantyPeriodMonths) {
		if (purchaseDate == null || warrantyPeriodMonths == null || warrantyPeriodMonths <= 0) {
			return null;
		}
		return purchaseDate.plusMonths(warrantyPeriodMonths);
	}

	private static String resolveSideLabel(String side) {
		if ("Rt".equalsIgnoreCase(side)) {
			return "우측 R";
		}
		if ("Lt".equalsIgnoreCase(side)) {
			return "좌측 L";
		}
		return side;
	}

	private static String buildProductDisplayName(
			String manufacturerName, String productName) {
		String product = blankToNull(productName);
		if (product == null) {
			return "-";
		}
		String manufacturer = blankToNull(manufacturerName);
		if (manufacturer == null || product.contains(manufacturer)) {
			return product;
		}
		return manufacturer + " " + product;
	}

	private static String buildTypeLabel(String typeName, String typeKorName) {
		List<String> parts = Stream.of(typeName, typeKorName)
				.map(MyHearingDeviceAssembler::blankToNull)
				.filter(Objects::nonNull)
				.distinct()
				.collect(Collectors.toCollection(ArrayList::new));
		if (parts.isEmpty()) {
			return "-";
		}
		return String.join(" · ", parts);
	}

	/** 적합관리 1~4차 — 첫 미완료 단계가 현재 진행 단계 */
	private static Integer resolveActiveClaimStep(InsuranceSubsidyRow row) {
		if (!isChecked(row.getSubmitChecked1())) {
			return 1;
		}
		if (!isChecked(row.getSubmitChecked2())) {
			return 2;
		}
		if (!isChecked(row.getSubmitChecked3())) {
			return 3;
		}
		if (!isChecked(row.getSubmitChecked4())) {
			return 4;
		}
		return null;
	}

	private static boolean isChecked(String value) {
		return "Y".equalsIgnoreCase(value);
	}

	private static String blankToNull(String value) {
		if (value == null) {
			return null;
		}
		String trimmed = value.trim();
		return trimmed.isEmpty() ? null : trimmed;
	}
}
