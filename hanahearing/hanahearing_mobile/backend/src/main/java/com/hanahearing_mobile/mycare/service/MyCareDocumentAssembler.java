package com.hanahearing_mobile.mycare.service;

import com.hanahearing_mobile.mycare.dto.MyCareDocumentRow;
import com.hanahearing_mobile.mycare.dto.response.GetMyCareDocumentsResponse;
import com.hanahearing_mobile.mycare.dto.response.MyCareDocumentResponse;
import com.hanahearing_mobile.mycare.dto.response.MyCareDocumentSummaryResponse;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

/** DB sourceType → 표시 제목·카테고리 매핑 */
final class MyCareDocumentAssembler {

	private static final Map<String, String> SOURCE_TYPE_TITLES = Map.ofEntries(
			Map.entry("PRESCRIPTION", "보청기 처방전"),
			Map.entry("PRESCRIPTION_TEST", "처방전 검사지"),
			Map.entry("PAYMENT_RECEIPT", "본인부담 영수증"),
			Map.entry("TAX_INVOICE", "세금계산서"),
			Map.entry("HEARING_AID_BARCODE", "보청기 바코드"),
			Map.entry("PAYMENT_CLAIM", "급여 지급청구서"),
			Map.entry("STANDARD_CONTRACT", "구매 계약서"),
			Map.entry("AUTHORIZATION", "위임장"),
			Map.entry("DEVICE_AUTHORIZATION", "위임장"),
			Map.entry("IDENTIFICATION", "신분증"),
			Map.entry("INSPECTION_CONFIRMATION", "검수확인서"),
			Map.entry("INSPECTION_CONFIRMATION_TEST", "검수확인서 검사지"),
			Map.entry("OTHER_DOCUMENTS", "기타 서류"),
			Map.entry("HEARING_TEST", "청력 검사지"),
			Map.entry("FITTING_REPORT", "피팅 리포트"),
			Map.entry("SUITABLE_MANAGEMENT_CLAIM", "적합관리급여청구서 1차"),
			Map.entry("SUITABLE_MANAGEMENT_CLAIM_SECOND", "적합관리급여청구서 2차"),
			Map.entry("SUITABLE_MANAGEMENT_CLAIM_THIRD", "적합관리급여청구서 3차"),
			Map.entry("SUITABLE_MANAGEMENT_CLAIM_FOURTH", "적합관리급여청구서 4차"));

	private static final Set<String> CONTRACT_TYPES = Set.of("STANDARD_CONTRACT");
	private static final Set<String> RECEIPT_TYPES =
			Set.of("PAYMENT_RECEIPT", "TAX_INVOICE");
	private static final Set<String> REPORT_TYPES = Set.of(
			"HEARING_TEST",
			"FITTING_REPORT",
			"PRESCRIPTION_TEST",
			"INSPECTION_CONFIRMATION",
			"INSPECTION_CONFIRMATION_TEST");

	private MyCareDocumentAssembler() {
	}

	static GetMyCareDocumentsResponse assemble(List<MyCareDocumentRow> rows) {
		List<MyCareDocumentResponse> documents = rows == null
				? List.of()
				: rows.stream()
						.map(MyCareDocumentAssembler::toResponse)
						.sorted(Comparator.comparing(
										MyCareDocumentResponse::getRegisteredDate,
										Comparator.nullsLast(Comparator.reverseOrder()))
								.thenComparing(
										MyCareDocumentResponse::getId,
										Comparator.reverseOrder()))
						.toList();

		long contract = documents.stream()
				.filter(doc -> "contract".equals(doc.getCategory()))
				.count();
		long subsidy = documents.stream()
				.filter(doc -> "subsidy".equals(doc.getCategory()))
				.count();

		return GetMyCareDocumentsResponse.builder()
				.documents(documents)
				.summary(MyCareDocumentSummaryResponse.builder()
						.all(documents.size())
						.contract(contract)
						.subsidy(subsidy)
						.build())
				.build();
	}

	private static MyCareDocumentResponse toResponse(MyCareDocumentRow row) {
		String sourceType = normalizeSourceType(row.getSourceType());
		String category = resolveCategory(sourceType);
		return MyCareDocumentResponse.builder()
				.id(row.getDocumentId())
				.title(resolveTitle(sourceType, row.getFileOrgName()))
				.category(category)
				.registeredDate(row.getRegisteredAt() != null
						? row.getRegisteredAt().toLocalDate()
						: null)
				.fileUrl(resolvePreviewPath(row.getFileUrl(), row.getFileKey()))
				.fileOrgName(blankToNull(row.getFileOrgName()))
				.saleId(row.getSaleId())
				.build();
	}

	/** file_url 디렉터리 + file_key → CommonFileController 상대 경로 (예: insurance_device/{key}) */
	private static String resolvePreviewPath(String fileUrl, String fileKey) {
		if (fileKey == null || fileKey.isBlank()) {
			return null;
		}
		String domain = extractFileDomain(fileUrl);
		if (domain == null) {
			return null;
		}
		return domain + "/" + fileKey.trim();
	}

	/** file_url 경로에서 insurance_* 도메인 — 가장 깊은(마지막) 세그먼트 사용 */
	private static String extractFileDomain(String fileUrl) {
		if (fileUrl == null || fileUrl.isBlank()) {
			return null;
		}
		String normalized = fileUrl.trim().replace('\\', '/');
		String found = null;
		for (String segment : normalized.split("/")) {
			if (!segment.isBlank() && segment.startsWith("insurance_")) {
				found = segment;
			}
		}
		return found;
	}

	private static String normalizeSourceType(String sourceType) {
		if (sourceType == null || sourceType.isBlank()) {
			return "OTHER_DOCUMENTS";
		}
		return sourceType.trim().toUpperCase(Locale.ROOT);
	}

	private static String resolveTitle(String sourceType, String fileOrgName) {
		String mapped = SOURCE_TYPE_TITLES.get(sourceType);
		if (mapped != null) {
			return mapped;
		}
		if (fileOrgName != null && !fileOrgName.isBlank()) {
			return fileOrgName.trim();
		}
		return "서류";
	}

	private static String resolveCategory(String sourceType) {
		if (CONTRACT_TYPES.contains(sourceType)) {
			return "contract";
		}
		if (RECEIPT_TYPES.contains(sourceType)) {
			return "receipt";
		}
		if (REPORT_TYPES.contains(sourceType)) {
			return "report";
		}
		if ("PRESCRIPTION".equals(sourceType)) {
			return "report";
		}
		return "subsidy";
	}

	private static String blankToNull(String value) {
		if (value == null || value.isBlank()) {
			return null;
		}
		return value.trim();
	}
}
