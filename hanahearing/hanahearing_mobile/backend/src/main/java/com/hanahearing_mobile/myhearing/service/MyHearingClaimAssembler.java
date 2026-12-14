package com.hanahearing_mobile.myhearing.service;

import com.hanahearing_mobile.home.dto.InsuranceBenefitRow;
import com.hanahearing_mobile.home.policy.InsuranceBenefitReapplyPolicy;
import com.hanahearing_mobile.myhearing.dto.response.AudiogramResponse;
import com.hanahearing_mobile.myhearing.dto.response.ClaimChecklistItemResponse;
import com.hanahearing_mobile.myhearing.dto.response.ClaimChecklistSummaryResponse;
import com.hanahearing_mobile.myhearing.dto.response.ClaimSummaryResponse;
import com.hanahearing_mobile.myhearing.dto.response.ClaimTimelineStepResponse;
import com.hanahearing_mobile.myhearing.dto.response.GetMyHearingClaimResponse;
import com.hanahearing_mobile.myhearing.dto.response.InsuranceClaimDetailRow;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

/** insurance_document row → 급여 현황(/claim) API 응답 */
final class MyHearingClaimAssembler {

	private static final String POLICY_NOTE = "일반 건강보험 기준 · 5년 1회 · 한쪽 기준";

	private MyHearingClaimAssembler() {
	}

	static GetMyHearingClaimResponse assemble(
			InsuranceClaimDetailRow row,
			List<InsuranceBenefitRow> benefitRows,
			AudiogramResponse audiogram,
			LocalDate today) {
		if (row == null) {
			return GetMyHearingClaimResponse.builder()
					.hasSubsidyTarget(false)
					.timeline(List.of())
					.checklist(List.of())
					.checklistSummary(emptyChecklistSummary())
					.build();
		}

		List<ClaimChecklistItemResponse> checklist = buildChecklist(row);
		ClaimChecklistSummaryResponse checklistSummary = summarizeChecklist(checklist);
		List<ClaimTimelineStepResponse> timeline =
				buildTimeline(row, audiogram);

		return GetMyHearingClaimResponse.builder()
				.hasSubsidyTarget(true)
				.summary(buildSummary(row, benefitRows, today))
				.timeline(timeline)
				.checklistSummary(checklistSummary)
				.checklist(checklist)
				.build();
	}

	private static ClaimSummaryResponse buildSummary(
			InsuranceClaimDetailRow row,
			List<InsuranceBenefitRow> benefitRows,
			LocalDate today) {
		LocalDate supportLimitEndDate = row.getSaleDate() != null
				? row.getSaleDate().plusYears(5)
				: null;
		Long supportLimitDaysUntil = supportLimitEndDate == null
				? null
				: ChronoUnit.DAYS.between(today, supportLimitEndDate);

		ClaimSummaryResponse.ClaimSummaryResponseBuilder builder =
				ClaimSummaryResponse.builder()
						.saleId(row.getSaleId())
						.receivedAmount(row.getDelegateAmount())
						.supportLimitEndDate(supportLimitEndDate)
						.supportLimitDaysUntil(supportLimitDaysUntil)
						.policyNote(POLICY_NOTE);

		InsuranceBenefitReapplyPolicy.findNextReapply(benefitRows, today)
				.ifPresent(next -> builder
						.reapplyEligibleDate(next.getEligibleDate())
						.reapplyDaysUntil(next.getDaysUntil()));

		return builder.build();
	}

	private static List<ClaimTimelineStepResponse> buildTimeline(
			InsuranceClaimDetailRow row,
			AudiogramResponse audiogram) {
		boolean step1Done = isEntVisitDone(row, audiogram);
		boolean step2Done = row.getSaleDate() != null;
		boolean step3Done = row.getSubmitDt1() != null || row.isHasSuitableManagementClaimFile();
		boolean step4Done = isClaimSubmitDone(row);
		boolean step5Done = isChecked(row.getSubmitChecked4());

		List<Boolean> doneFlags = List.of(step1Done, step2Done, step3Done, step4Done, step5Done);
		int activeIndex = resolveActiveStepIndex(doneFlags);

		String purchaseSubtitle = buildPurchaseSubtitle(row);
		LocalDate audiogramDate = audiogram != null ? audiogram.getInspectDt() : null;

		List<ClaimTimelineStepResponse> steps = List.of(
				step(1, pickDate(audiogramDate, row.getSaleDate()), doneFlags.get(0), activeIndex,
						"이비인후과 진료", "청력검사 + 보청기 처방전 발급"),
				step(2, row.getSaleDate(), doneFlags.get(1), activeIndex,
						"보청기 구매", purchaseSubtitle),
				step(3, row.getSubmitDt1(), doneFlags.get(2), activeIndex,
						"적합관리 확인서 발급", "1개월 후 이비인후과 재방문"),
				step(4, resolveClaimSubmitDate(row), doneFlags.get(3), activeIndex,
						"급여 신청서 제출", "국민건강보험공단 방문 또는 온라인"),
				step(5, row.getSubmitDt4(), doneFlags.get(4), activeIndex,
						"급여 지급", "심사 후 계좌 입금 (약 2~4주)"));

		return steps;
	}

	private static ClaimTimelineStepResponse step(
			int stepNo,
			LocalDate date,
			boolean done,
			int activeIndex,
			String title,
			String subtitle) {
		String status;
		if (done) {
			status = "done";
		} else if (activeIndex == stepNo - 1) {
			status = "active";
		} else {
			status = "pending";
		}
		return ClaimTimelineStepResponse.builder()
				.step(stepNo)
				.date(date)
				.status(status)
				.title(title)
				.subtitle(subtitle)
				.build();
	}

	private static int resolveActiveStepIndex(List<Boolean> doneFlags) {
		for (int i = 0; i < doneFlags.size(); i++) {
			if (!doneFlags.get(i)) {
				return i;
			}
		}
		return -1;
	}

	private static List<ClaimChecklistItemResponse> buildChecklist(InsuranceClaimDetailRow row) {
		return List.of(
				checklistItem(
						"prescription",
						"보청기 처방전",
						"이비인후과 발급",
						hasPrescription(row)),
				checklistItem(
						"hearing_test",
						"청력 검사지",
						"이비인후과·검사기관",
						row.isHasHearingTestFile()),
				checklistItem(
						"standard_contract",
						"구매 계약서",
						"하나히어링 센터",
						row.isHasStandardContractFile()),
				checklistItem(
						"payment_claim",
						"급여 지급청구서",
						"센터 발급",
						row.isHasPaymentClaimFile() || isNotBlank(row.getChargeDt())),
				checklistItem(
						"inspection",
						"검수확인서",
						"센터 발급",
						isNotBlank(row.getInspection()) || row.isHasInspectionConfirmationFile()),
				checklistItem(
						"id_card",
						"신분증 사본",
						"본인 확인",
						isIdCardReady(row)),
				checklistItem(
						"suitable_management",
						"적합관리 확인서",
						"1차 적합관리",
						row.getSubmitDt1() != null || row.isHasSuitableManagementClaimFile()));
	}

	private static ClaimChecklistItemResponse checklistItem(
			String id, String title, String subtitle, boolean completed) {
		return ClaimChecklistItemResponse.builder()
				.id(id)
				.title(title)
				.subtitle(subtitle)
				.completed(completed)
				.build();
	}

	private static ClaimChecklistSummaryResponse summarizeChecklist(
			List<ClaimChecklistItemResponse> checklist) {
		if (checklist == null || checklist.isEmpty()) {
			return emptyChecklistSummary();
		}
		int total = checklist.size();
		int ready = (int) checklist.stream().filter(ClaimChecklistItemResponse::isCompleted).count();
		int percent = total == 0 ? 0 : Math.round(ready * 100f / total);
		return ClaimChecklistSummaryResponse.builder()
				.readyCount(ready)
				.totalCount(total)
				.progressPercent(percent)
				.build();
	}

	private static ClaimChecklistSummaryResponse emptyChecklistSummary() {
		return ClaimChecklistSummaryResponse.builder()
				.readyCount(0)
				.totalCount(0)
				.progressPercent(0)
				.build();
	}

	private static boolean isEntVisitDone(
			InsuranceClaimDetailRow row, AudiogramResponse audiogram) {
		if (audiogram != null && audiogram.getInspectDt() != null) {
			return true;
		}
		return hasPrescription(row) || row.isHasHearingTestFile();
	}

	private static boolean hasPrescription(InsuranceClaimDetailRow row) {
		return isNotBlank(row.getPrescription()) || row.isHasPrescriptionFile();
	}

	private static boolean isClaimSubmitDone(InsuranceClaimDetailRow row) {
		return row.isHasPaymentClaimFile()
				|| isNotBlank(row.getChargeDt())
				|| isChecked(row.getFinished());
	}

	private static boolean isIdCardReady(InsuranceClaimDetailRow row) {
		return isChecked(row.getHasIdCard()) || row.isHasIdentificationFile();
	}

	private static LocalDate resolveClaimSubmitDate(InsuranceClaimDetailRow row) {
		if (isNotBlank(row.getChargeDt())) {
			try {
				return LocalDate.parse(row.getChargeDt().trim());
			} catch (RuntimeException ignored) {
				// charge_dt 형식 불일치 시 null
			}
		}
		return null;
	}

	private static LocalDate pickDate(LocalDate primary, LocalDate fallback) {
		return primary != null ? primary : fallback;
	}

	private static String buildPurchaseSubtitle(InsuranceClaimDetailRow row) {
		String franchise = blankToNull(row.getFranchiseName());
		String product = buildProductDisplayName(
				row.getManufacturerName(), row.getProductName());
		if (franchise == null) {
			return product;
		}
		if (product == null || "-".equals(product)) {
			return franchise;
		}
		return franchise + " · " + product;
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

	private static boolean isChecked(String value) {
		return "Y".equalsIgnoreCase(value);
	}

	private static boolean isNotBlank(String value) {
		return value != null && !value.isBlank();
	}

	private static String blankToNull(String value) {
		if (value == null) {
			return null;
		}
		String trimmed = value.trim();
		return trimmed.isEmpty() ? null : trimmed;
	}
}
