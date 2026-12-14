package com.hanahearing.customer.service.kaphab;

import com.hanahearing.customer.dto.kaphab.benefitprofile.CustomerKAphabBenefitProfileDto;
import com.hanahearing.customer.dto.kaphab.benefitprofile.CustomerKAphabBenefitProfileGetResponse;
import com.hanahearing.customer.dto.kaphab.benefitprofile.CustomerKAphabBenefitProfilePutRequest;
import com.hanahearing.customer.mapper.CustomerKAphabBenefitProfileMapper;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.customer.service.servicejourney.orchestration.ServiceJourneyHeadResolver;
import com.hanahearing.customer.service.servicejourney.reconcile.ServiceJourneyReconcileService;
import com.hanahearing.domain.Customer;
import com.hanahearing.domain.CustomerPhoneNumber;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.nio.file.Files;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** K-APHAB 24문항 부록 + 초기상담(early_consult_questionnaire) 조회·저장·합본 PDF·여정 정합 */
@Service
@RequiredArgsConstructor
@Slf4j
public class CustomerKAphabBenefitProfileService {

	private static final DateTimeFormatter RECORD_DATE = DateTimeFormatter.BASIC_ISO_DATE;
	private static final Set<String> CHOICES = Set.of("가", "나", "다", "라", "마", "바", "사");

	/** 미리보기·다운로드: 초기상담+K-APHAB 3페이지(스텝8) */
	public static final String PDF_LAYOUT_STEP8_BUNDLE = "STEP8_BUNDLE";
	/** 미리보기·다운로드: K-APHAB 2페이지만(스텝12 post) */
	public static final String PDF_LAYOUT_KAPHAB_ONLY = "KAPHAB_ONLY";

	private final CustomerKAphabBenefitProfileMapper benefitProfileMapper;
	private final CustomerMapper customerMapper;
	private final ServiceJourneyHeadResolver serviceJourneyHeadResolver;
	private final ServiceJourneyReconcileService serviceJourneyReconcileService;
	private final CustomerKAphabBenefitProfilePdfPipeline benefitProfilePdfPipeline;

	@Transactional
	public CustomerKAphabBenefitProfileGetResponse getBenefitProfile(Long customerId) {
		CustomerKAphabBenefitProfileDto row = benefitProfileMapper.selectByCustomerId(customerId);
		if (row == null) {
			row = initializeBaseline(customerId);
		}
		return toGetResponse(row);
	}

	@Transactional
	public CustomerKAphabBenefitProfileGetResponse putBenefitProfile(
			Long customerId, CustomerKAphabBenefitProfilePutRequest req) {
		validateIncoming(req);
		CustomerKAphabBenefitProfileDto existing = benefitProfileMapper.selectByCustomerId(customerId);
		if (existing == null) {
			existing = initializeBaseline(customerId);
		}
		CustomerKAphabBenefitProfileDto merged = applyPut(existing, req);
		Customer customer = customerMapper.selectCustomerById(customerId);
		List<CustomerPhoneNumber> phones = customerMapper.selectCustomerPhoneNumberList(customerId);
		Map<String, Object> mergedEarly =
				CustomerKAphabBenefitProfileEarlyConsultSupport.mergeEarlyConsult(
						customer, phones, existing.getEarlyConsultJson(), req.getEarlyConsult());
		boolean earlyComplete =
				CustomerKAphabBenefitProfileEarlyConsultSupport.isEarlyConsultComplete(mergedEarly);
		String earlyJson = CustomerKAphabBenefitProfileEarlyConsultSupport.mapToJson(mergedEarly);
		merged =
				merged.toBuilder()
						.earlyConsultJson(earlyJson)
						.earlyConsultComplete(earlyComplete)
						.build();
		validateMerged(merged);
		benefitProfileMapper.updateSurvey(merged);
		regenerateStoredPdf(customerId);
		var head = serviceJourneyHeadResolver.resolveActiveJourneyHead(customerId);
		if (head != null && head.getServiceJourneyId() != null) {
			serviceJourneyReconcileService.reconcileJourney(customerId, head.getServiceJourneyId());
		}
		return toGetResponse(benefitProfileMapper.selectByCustomerId(customerId));
	}

	public byte[] getStoredPdfOrThrow(Long customerId) {
		CustomerKAphabBenefitProfileDto row = benefitProfileMapper.selectByCustomerId(customerId);
		if (row == null || row.getPdfFileKey() == null || row.getPdfFileKey().isBlank()) {
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
		var path = benefitProfilePdfPipeline.pdfPath(customerId, row.getPdfFileKey());
		if (!Files.isRegularFile(path)) {
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
		try {
			return Files.readAllBytes(path);
		} catch (Exception e) {
			log.warn("K-APHAB benefit profile PDF read failed customerId={}", customerId, e);
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
	}

	/** layout 이 있으면 DB 기준으로 즉시 렌더(스텝8·12 미리보기 분기), 없으면 저장 파일 */
	public byte[] getBenefitProfilePdfBytesOrThrow(Long customerId, String layout) {
		if (layout == null || layout.isBlank()) {
			return getStoredPdfOrThrow(customerId);
		}
		CustomerKAphabBenefitProfileDto row = benefitProfileMapper.selectByCustomerId(customerId);
		if (row == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
		try {
			return benefitProfilePdfPipeline.renderPdfBytes(row, includeEarlyForLayout(layout));
		} catch (CommonException e) {
			throw e;
		} catch (Exception e) {
			log.warn("K-APHAB benefit profile PDF render failed customerId={}", customerId, e);
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
	}

	public List<byte[]> getBenefitProfilePreviewImagesOrThrow(Long customerId, String layout) {
		CustomerKAphabBenefitProfileDto row = benefitProfileMapper.selectByCustomerId(customerId);
		if (row == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
		try {
			var merged =
					benefitProfilePdfPipeline.buildMergedJasperPrint(row, includeEarlyForLayout(layout));
			return benefitProfilePdfPipeline.renderPreviewPngBytes(merged);
		} catch (CommonException e) {
			throw e;
		} catch (Exception e) {
			log.warn("K-APHAB benefit profile preview render failed customerId={}", customerId, e);
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
	}

	private static boolean includeEarlyForLayout(String layout) {
		if (layout == null || layout.isBlank()) {
			return true;
		}
		return PDF_LAYOUT_STEP8_BUNDLE.equalsIgnoreCase(layout.trim());
	}

	private void regenerateStoredPdf(Long customerId) {
		CustomerKAphabBenefitProfileDto row = benefitProfileMapper.selectByCustomerId(customerId);
		if (row == null) {
			return;
		}
		try {
			byte[] pdf = benefitProfilePdfPipeline.renderPdfBytes(row, !allWithHaComplete(row));
			String newKey = benefitProfilePdfPipeline.writePdfReplacingOld(customerId, row, pdf);
			benefitProfileMapper.updatePdfMeta(customerId, newKey, LocalDateTime.now());
		} catch (CommonException e) {
			throw e;
		} catch (Exception e) {
			log.error("K-APHAB benefit profile PDF 생성 실패 customerId={}", customerId, e);
			throw new RuntimeException("K-APHAB benefit profile PDF 생성 실패", e);
		}
	}

	private static boolean allWithHaComplete(CustomerKAphabBenefitProfileDto row) {
		for (int q = 1; q <= 24; q++) {
			String w = withHaGetter(row, q);
			if (w == null || !CHOICES.contains(w)) {
				return false;
			}
		}
		return true;
	}

	private static String withHaGetter(CustomerKAphabBenefitProfileDto r, int q) {
		return switch (q) {
			case 1 -> r.getQ1W();
			case 2 -> r.getQ2W();
			case 3 -> r.getQ3W();
			case 4 -> r.getQ4W();
			case 5 -> r.getQ5W();
			case 6 -> r.getQ6W();
			case 7 -> r.getQ7W();
			case 8 -> r.getQ8W();
			case 9 -> r.getQ9W();
			case 10 -> r.getQ10W();
			case 11 -> r.getQ11W();
			case 12 -> r.getQ12W();
			case 13 -> r.getQ13W();
			case 14 -> r.getQ14W();
			case 15 -> r.getQ15W();
			case 16 -> r.getQ16W();
			case 17 -> r.getQ17W();
			case 18 -> r.getQ18W();
			case 19 -> r.getQ19W();
			case 20 -> r.getQ20W();
			case 21 -> r.getQ21W();
			case 22 -> r.getQ22W();
			case 23 -> r.getQ23W();
			case 24 -> r.getQ24W();
			default -> null;
		};
	}

	private static void validateIncoming(CustomerKAphabBenefitProfilePutRequest r) {
		assertChoice(r.getQ1Wo());
		assertChoice(r.getQ1W());
		assertChoice(r.getQ2Wo());
		assertChoice(r.getQ2W());
		assertChoice(r.getQ3Wo());
		assertChoice(r.getQ3W());
		assertChoice(r.getQ4Wo());
		assertChoice(r.getQ4W());
		assertChoice(r.getQ5Wo());
		assertChoice(r.getQ5W());
		assertChoice(r.getQ6Wo());
		assertChoice(r.getQ6W());
		assertChoice(r.getQ7Wo());
		assertChoice(r.getQ7W());
		assertChoice(r.getQ8Wo());
		assertChoice(r.getQ8W());
		assertChoice(r.getQ9Wo());
		assertChoice(r.getQ9W());
		assertChoice(r.getQ10Wo());
		assertChoice(r.getQ10W());
		assertChoice(r.getQ11Wo());
		assertChoice(r.getQ11W());
		assertChoice(r.getQ12Wo());
		assertChoice(r.getQ12W());
		assertChoice(r.getQ13Wo());
		assertChoice(r.getQ13W());
		assertChoice(r.getQ14Wo());
		assertChoice(r.getQ14W());
		assertChoice(r.getQ15Wo());
		assertChoice(r.getQ15W());
		assertChoice(r.getQ16Wo());
		assertChoice(r.getQ16W());
		assertChoice(r.getQ17Wo());
		assertChoice(r.getQ17W());
		assertChoice(r.getQ18Wo());
		assertChoice(r.getQ18W());
		assertChoice(r.getQ19Wo());
		assertChoice(r.getQ19W());
		assertChoice(r.getQ20Wo());
		assertChoice(r.getQ20W());
		assertChoice(r.getQ21Wo());
		assertChoice(r.getQ21W());
		assertChoice(r.getQ22Wo());
		assertChoice(r.getQ22W());
		assertChoice(r.getQ23Wo());
		assertChoice(r.getQ23W());
		assertChoice(r.getQ24Wo());
		assertChoice(r.getQ24W());
	}

	private static void assertChoice(String v) {
		if (v == null || v.isBlank()) {
			return;
		}
		if (!CHOICES.contains(v)) {
			throw new CommonException(ExceptionCode.INVALID_VALUE);
		}
	}

	private static void validateMerged(CustomerKAphabBenefitProfileDto row) {
		for (String v : CustomerKAphabBenefitProfilePdfPipeline.buildChoiceSequence(row)) {
			if (v != null && !v.isBlank() && !CHOICES.contains(v)) {
				throw new CommonException(ExceptionCode.INVALID_VALUE);
			}
		}
	}

	private static String pick(String cur, String in) {
		return in != null ? in : cur;
	}

	private static CustomerKAphabBenefitProfileDto applyPut(
			CustomerKAphabBenefitProfileDto e, CustomerKAphabBenefitProfilePutRequest r) {
		return e.toBuilder()
				.q1Wo(pick(e.getQ1Wo(), r.getQ1Wo()))
				.q1W(pick(e.getQ1W(), r.getQ1W()))
				.q2Wo(pick(e.getQ2Wo(), r.getQ2Wo()))
				.q2W(pick(e.getQ2W(), r.getQ2W()))
				.q3Wo(pick(e.getQ3Wo(), r.getQ3Wo()))
				.q3W(pick(e.getQ3W(), r.getQ3W()))
				.q4Wo(pick(e.getQ4Wo(), r.getQ4Wo()))
				.q4W(pick(e.getQ4W(), r.getQ4W()))
				.q5Wo(pick(e.getQ5Wo(), r.getQ5Wo()))
				.q5W(pick(e.getQ5W(), r.getQ5W()))
				.q6Wo(pick(e.getQ6Wo(), r.getQ6Wo()))
				.q6W(pick(e.getQ6W(), r.getQ6W()))
				.q7Wo(pick(e.getQ7Wo(), r.getQ7Wo()))
				.q7W(pick(e.getQ7W(), r.getQ7W()))
				.q8Wo(pick(e.getQ8Wo(), r.getQ8Wo()))
				.q8W(pick(e.getQ8W(), r.getQ8W()))
				.q9Wo(pick(e.getQ9Wo(), r.getQ9Wo()))
				.q9W(pick(e.getQ9W(), r.getQ9W()))
				.q10Wo(pick(e.getQ10Wo(), r.getQ10Wo()))
				.q10W(pick(e.getQ10W(), r.getQ10W()))
				.q11Wo(pick(e.getQ11Wo(), r.getQ11Wo()))
				.q11W(pick(e.getQ11W(), r.getQ11W()))
				.q12Wo(pick(e.getQ12Wo(), r.getQ12Wo()))
				.q12W(pick(e.getQ12W(), r.getQ12W()))
				.q13Wo(pick(e.getQ13Wo(), r.getQ13Wo()))
				.q13W(pick(e.getQ13W(), r.getQ13W()))
				.q14Wo(pick(e.getQ14Wo(), r.getQ14Wo()))
				.q14W(pick(e.getQ14W(), r.getQ14W()))
				.q15Wo(pick(e.getQ15Wo(), r.getQ15Wo()))
				.q15W(pick(e.getQ15W(), r.getQ15W()))
				.q16Wo(pick(e.getQ16Wo(), r.getQ16Wo()))
				.q16W(pick(e.getQ16W(), r.getQ16W()))
				.q17Wo(pick(e.getQ17Wo(), r.getQ17Wo()))
				.q17W(pick(e.getQ17W(), r.getQ17W()))
				.q18Wo(pick(e.getQ18Wo(), r.getQ18Wo()))
				.q18W(pick(e.getQ18W(), r.getQ18W()))
				.q19Wo(pick(e.getQ19Wo(), r.getQ19Wo()))
				.q19W(pick(e.getQ19W(), r.getQ19W()))
				.q20Wo(pick(e.getQ20Wo(), r.getQ20Wo()))
				.q20W(pick(e.getQ20W(), r.getQ20W()))
				.q21Wo(pick(e.getQ21Wo(), r.getQ21Wo()))
				.q21W(pick(e.getQ21W(), r.getQ21W()))
				.q22Wo(pick(e.getQ22Wo(), r.getQ22Wo()))
				.q22W(pick(e.getQ22W(), r.getQ22W()))
				.q23Wo(pick(e.getQ23Wo(), r.getQ23Wo()))
				.q23W(pick(e.getQ23W(), r.getQ23W()))
				.q24Wo(pick(e.getQ24Wo(), r.getQ24Wo()))
				.q24W(pick(e.getQ24W(), r.getQ24W()))
				.build();
	}

	private CustomerKAphabBenefitProfileDto initializeBaseline(Long customerId) {
		CustomerKAphabBenefitProfileDto insert =
				CustomerKAphabBenefitProfileDto.builder()
						.customerId(customerId)
						.recordDate(LocalDate.now().format(RECORD_DATE))
						.earlyConsultJson("{}")
						.earlyConsultComplete(false)
						.build();
		benefitProfileMapper.insertRow(insert);
		return benefitProfileMapper.selectByCustomerId(customerId);
	}

	private static CustomerKAphabBenefitProfileGetResponse toGetResponse(CustomerKAphabBenefitProfileDto row) {
		Map<String, Object> early =
				CustomerKAphabBenefitProfileEarlyConsultSupport.sanitizeForApi(
						CustomerKAphabBenefitProfileEarlyConsultSupport.parseJsonToMap(row.getEarlyConsultJson()));
		return CustomerKAphabBenefitProfileGetResponse.builder()
				.customerId(row.getCustomerId())
				.recordDate(row.getRecordDate())
				.earlyConsult(early.isEmpty() ? null : early)
				.earlyConsultComplete(Boolean.TRUE.equals(row.getEarlyConsultComplete()))
				.q1Wo(row.getQ1Wo())
				.q1W(row.getQ1W())
				.q2Wo(row.getQ2Wo())
				.q2W(row.getQ2W())
				.q3Wo(row.getQ3Wo())
				.q3W(row.getQ3W())
				.q4Wo(row.getQ4Wo())
				.q4W(row.getQ4W())
				.q5Wo(row.getQ5Wo())
				.q5W(row.getQ5W())
				.q6Wo(row.getQ6Wo())
				.q6W(row.getQ6W())
				.q7Wo(row.getQ7Wo())
				.q7W(row.getQ7W())
				.q8Wo(row.getQ8Wo())
				.q8W(row.getQ8W())
				.q9Wo(row.getQ9Wo())
				.q9W(row.getQ9W())
				.q10Wo(row.getQ10Wo())
				.q10W(row.getQ10W())
				.q11Wo(row.getQ11Wo())
				.q11W(row.getQ11W())
				.q12Wo(row.getQ12Wo())
				.q12W(row.getQ12W())
				.q13Wo(row.getQ13Wo())
				.q13W(row.getQ13W())
				.q14Wo(row.getQ14Wo())
				.q14W(row.getQ14W())
				.q15Wo(row.getQ15Wo())
				.q15W(row.getQ15W())
				.q16Wo(row.getQ16Wo())
				.q16W(row.getQ16W())
				.q17Wo(row.getQ17Wo())
				.q17W(row.getQ17W())
				.q18Wo(row.getQ18Wo())
				.q18W(row.getQ18W())
				.q19Wo(row.getQ19Wo())
				.q19W(row.getQ19W())
				.q20Wo(row.getQ20Wo())
				.q20W(row.getQ20W())
				.q21Wo(row.getQ21Wo())
				.q21W(row.getQ21W())
				.q22Wo(row.getQ22Wo())
				.q22W(row.getQ22W())
				.q23Wo(row.getQ23Wo())
				.q23W(row.getQ23W())
				.q24Wo(row.getQ24Wo())
				.q24W(row.getQ24W())
				.pdfFileKey(row.getPdfFileKey())
				.pdfGeneratedAt(row.getPdfGeneratedAt())
				.build();
	}
}
