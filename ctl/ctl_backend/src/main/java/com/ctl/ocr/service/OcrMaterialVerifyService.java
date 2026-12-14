package com.ctl.ocr.service;

import com.ctl.common.ai.OpenAiClient;
import com.ctl.ocr.dto.res.InvoiceOcrLineRes;
import com.ctl.ocr.dto.res.InvoiceOcrRes;
import com.ctl.ocr.support.OcrPromptFactory;
import com.ctl.ocr.support.OcrResultParser;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.util.CollectionUtils;
import org.springframework.util.StringUtils;

/**
 * 2차(텍스트) JSON 추출 후, 업로드된 vision 이미지로 materialNo/lineNo를 재확인·보정한다.
 * AI 결과는 명확히 매칭된 경우에만 draft에 반영한다.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class OcrMaterialVerifyService {

    private final OpenAiClient openAiClient;
    private final OcrPromptFactory ocrPromptFactory;
    private final OcrResultParser ocrResultParser;
    private final ObjectMapper objectMapper;

    /**
     * 이미 OpenAI에 업로드된 vision file id로 material을 재확인한다.
     * file id 삭제 책임은 호출부에 있다.
     */
    public List<InvoiceOcrRes> verifyWithImages(
            String fileName,
            List<String> imageFileIds,
            List<InvoiceOcrRes> draftInvoices
    ) {
        if (draftInvoices == null || draftInvoices.isEmpty() || CollectionUtils.isEmpty(imageFileIds)) {
            return draftInvoices;
        }

        try {
            String draftJson = buildDraftPayload(draftInvoices);
            String prompt = ocrPromptFactory.buildMaterialVerifyPrompt(draftJson);
            log.info("OCR Material 재확인 프롬프트 - fileName: {}\n{}", fileName, prompt);

            String rawResponse = openAiClient.askWithImages(prompt, imageFileIds);
            log.info(
                    "OCR Material 재확인 응답 - fileName: {}, responseLength: {}\n{}",
                    fileName,
                    rawResponse != null ? rawResponse.length() : 0,
                    rawResponse
            );

            return applyCorrections(fileName, draftInvoices, rawResponse);
        } catch (Exception e) {
            log.warn(
                    "OCR Material 재확인 실패 — draft 유지 - fileName: {}, cause: {}",
                    fileName,
                    e.getMessage(),
                    e
            );
            return draftInvoices;
        }
    }

    String buildDraftPayload(List<InvoiceOcrRes> draftInvoices) {
        ObjectNode root = objectMapper.createObjectNode();
        ArrayNode invoices = root.putArray("invoices");
        for (InvoiceOcrRes invoice : draftInvoices) {
            ObjectNode inv = invoices.addObject();
            inv.put("invoiceNo", blankToEmpty(invoice.getInvoiceNo()));
            ArrayNode lines = inv.putArray("lines");
            if (invoice.getLines() == null) {
                continue;
            }
            for (InvoiceOcrLineRes line : invoice.getLines()) {
                ObjectNode lineNode = lines.addObject();
                lineNode.put("lineNo", blankToEmpty(line.getLineNo()));
                lineNode.put("materialNo", blankToEmpty(line.getMaterialNo()));
                lineNode.put("quantity", blankToEmpty(line.getQuantity()));
                lineNode.put("unitPrice", blankToEmpty(line.getUnitPrice()));
                lineNode.put("extendedPrice", blankToEmpty(line.getExtendedPrice()));
            }
        }
        try {
            return objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(root);
        } catch (Exception e) {
            return "{}";
        }
    }

    List<InvoiceOcrRes> applyCorrections(String fileName, List<InvoiceOcrRes> draftInvoices, String rawResponse) {
        String json = ocrResultParser.extractJsonContent(rawResponse);
        if (!StringUtils.hasText(json)) {
            return draftInvoices;
        }

        JsonNode root;
        try {
            root = objectMapper.readTree(json);
        } catch (Exception e) {
            log.warn("OCR Material 재확인 JSON 파싱 실패 - fileName: {}, cause: {}", fileName, e.getMessage());
            return draftInvoices;
        }

        JsonNode invoicesNode = root.get("invoices");
        if (invoicesNode == null || !invoicesNode.isArray()) {
            if (root.isArray()) {
                invoicesNode = root;
            } else {
                log.warn("OCR Material 재확인 invoices 배열 없음 - fileName: {}", fileName);
                return draftInvoices;
            }
        }

        boolean[] usedVerifiedInvoices = new boolean[invoicesNode.size()];
        int draftInvoiceCount = draftInvoices.size();
        for (InvoiceOcrRes draft : draftInvoices) {
            int verifiedIndex = findMatchingInvoiceIndex(
                    fileName,
                    draft,
                    invoicesNode,
                    usedVerifiedInvoices,
                    draftInvoiceCount
            );
            if (verifiedIndex < 0) {
                log.info(
                        "OCR Material Invoice 매칭 실패 - fileName: {}, draftInvoiceNo: {}",
                        fileName,
                        draft.getInvoiceNo()
                );
                continue;
            }
            usedVerifiedInvoices[verifiedIndex] = true;

            JsonNode verifiedInv = invoicesNode.get(verifiedIndex);
            fillBlankInvoiceNo(draft, verifiedInv);

            JsonNode verifiedLines = verifiedInv.get("lines");
            if (verifiedLines == null || !verifiedLines.isArray()
                    || draft.getLines() == null || draft.getLines().isEmpty()) {
                continue;
            }
            applyLineCorrections(fileName, draft.getInvoiceNo(), draft.getLines(), verifiedLines);
        }

        return draftInvoices;
    }

    /** 테스트 호환: fileName 없이 호출 시 "-" 사용 */
    List<InvoiceOcrRes> applyCorrections(List<InvoiceOcrRes> draftInvoices, String rawResponse) {
        return applyCorrections("-", draftInvoices, rawResponse);
    }

    private int findMatchingInvoiceIndex(
            String fileName,
            InvoiceOcrRes draft,
            JsonNode invoicesNode,
            boolean[] used,
            int draftInvoiceCount
    ) {
        String draftInvoiceNo = normalizeKey(draft.getInvoiceNo());

        if (StringUtils.hasText(draftInvoiceNo)) {
            Integer matched = null;
            for (int i = 0; i < invoicesNode.size(); i++) {
                if (used[i]) {
                    continue;
                }
                String verifiedInvoiceNo = normalizeKey(text(invoicesNode.get(i), "invoiceNo"));
                if (!StringUtils.hasText(verifiedInvoiceNo)) {
                    continue;
                }
                if (draftInvoiceNo.equals(verifiedInvoiceNo)) {
                    if (matched != null) {
                        log.info(
                                "OCR Material Invoice 중복 invoiceNo - fileName: {}, invoiceNo: {}",
                                fileName,
                                draft.getInvoiceNo()
                        );
                        return -1;
                    }
                    matched = i;
                }
            }
            if (matched == null) {
                for (int i = 0; i < invoicesNode.size(); i++) {
                    if (used[i]) {
                        continue;
                    }
                    String verifiedInvoiceNo = text(invoicesNode.get(i), "invoiceNo");
                    if (StringUtils.hasText(verifiedInvoiceNo)
                            && !draftInvoiceNo.equals(normalizeKey(verifiedInvoiceNo))) {
                        log.info(
                                "OCR Material Invoice 번호 불일치 - fileName: {}, draftInvoiceNo: {}, verifiedInvoiceNo: {}",
                                fileName,
                                draft.getInvoiceNo(),
                                verifiedInvoiceNo
                        );
                    }
                }
            }
            return matched != null ? matched : -1;
        }

        // draft invoiceNo 비어 있음 → draft·verified 모두 1건일 때만 허용
        if (draftInvoiceCount == 1 && invoicesNode.size() == 1 && !used[0]) {
            return 0;
        }

        log.info(
                "OCR Material Invoice 매칭 불가(빈 draft invoiceNo) - fileName: {}, draftCount: {}, verifiedCount: {}",
                fileName,
                draftInvoiceCount,
                invoicesNode.size()
        );
        return -1;
    }

    private void fillBlankInvoiceNo(InvoiceOcrRes draft, JsonNode verifiedInv) {
        String verifiedInvoiceNo = text(verifiedInv, "invoiceNo");
        if (!StringUtils.hasText(draft.getInvoiceNo()) && StringUtils.hasText(verifiedInvoiceNo)) {
            draft.setInvoiceNo(verifiedInvoiceNo.trim());
        }
    }

    private void applyLineCorrections(
            String fileName,
            String invoiceNo,
            List<InvoiceOcrLineRes> draftLines,
            JsonNode verifiedLines
    ) {
        boolean[] used = new boolean[verifiedLines.size()];
        boolean allowSingleItemFallback = draftLines.size() == 1 && verifiedLines.size() == 1;

        for (InvoiceOcrLineRes draftLine : draftLines) {
            LineMatch match = findMatchingLine(draftLine, verifiedLines, used, allowSingleItemFallback);
            if (match.type() == MatchType.NONE) {
                log.info(
                        "OCR Material Line 매칭 실패 - fileName: {}, invoiceNo: {}, draftLineNo: {}, draftMaterialNo: {}",
                        fileName,
                        invoiceNo,
                        draftLine.getLineNo(),
                        draftLine.getMaterialNo()
                );
                continue;
            }

            used[match.index()] = true;
            mergeLineFields(fileName, invoiceNo, draftLine, verifiedLines.get(match.index()), match.type());
        }
    }

    private LineMatch findMatchingLine(
            InvoiceOcrLineRes draftLine,
            JsonNode verifiedLines,
            boolean[] used,
            boolean allowSingleItemFallback
    ) {
        String draftLineNo = normalizeKey(draftLine.getLineNo());

        if (StringUtils.hasText(draftLineNo)) {
            Integer exact = null;
            for (int i = 0; i < verifiedLines.size(); i++) {
                if (used[i]) {
                    continue;
                }
                String verifiedLineNo = normalizeKey(text(verifiedLines.get(i), "lineNo"));
                if (draftLineNo.equals(verifiedLineNo)) {
                    if (exact != null) {
                        return LineMatch.none();
                    }
                    exact = i;
                }
            }
            if (exact != null) {
                return new LineMatch(exact, MatchType.EXACT_LINE_NO);
            }
        }

        Integer uniqueField = findUniqueAuxiliaryMatch(draftLine, verifiedLines, used);
        if (uniqueField != null) {
            return new LineMatch(uniqueField, MatchType.UNIQUE_FIELD_MATCH);
        }

        if (allowSingleItemFallback && !used[0]) {
            return new LineMatch(0, MatchType.SINGLE_ITEM_FALLBACK);
        }

        return LineMatch.none();
    }

    /**
     * quantity + unitPrice + extendedPrice (+ materialNo if present) 조합으로
     * unused 검증 라인 중 후보가 정확히 1개일 때만 인덱스 반환.
     */
    private Integer findUniqueAuxiliaryMatch(
            InvoiceOcrLineRes draftLine,
            JsonNode verifiedLines,
            boolean[] used
    ) {
        Integer matched = null;
        int candidateCount = 0;

        for (int i = 0; i < verifiedLines.size(); i++) {
            if (used[i]) {
                continue;
            }
            JsonNode verified = verifiedLines.get(i);
            if (!auxiliaryFieldsMatch(draftLine, verified)) {
                continue;
            }
            candidateCount++;
            matched = i;
            if (candidateCount > 1) {
                log.info(
                        "OCR Material Line 보조필드 후보 다수 - draftLineNo: {}, draftMaterialNo: {}, quantity: {}, unitPrice: {}, extendedPrice: {}",
                        draftLine.getLineNo(),
                        draftLine.getMaterialNo(),
                        draftLine.getQuantity(),
                        draftLine.getUnitPrice(),
                        draftLine.getExtendedPrice()
                );
                return null;
            }
        }

        return candidateCount == 1 ? matched : null;
    }

    private boolean auxiliaryFieldsMatch(InvoiceOcrLineRes draftLine, JsonNode verified) {
        boolean anyDraftNumeric = StringUtils.hasText(draftLine.getQuantity())
                || StringUtils.hasText(draftLine.getUnitPrice())
                || StringUtils.hasText(draftLine.getExtendedPrice());
        if (!anyDraftNumeric) {
            return false;
        }

        if (!numericOrTextEquals(draftLine.getQuantity(), text(verified, "quantity"))) {
            return false;
        }
        if (!numericOrTextEquals(draftLine.getUnitPrice(), text(verified, "unitPrice"))) {
            return false;
        }
        if (!numericOrTextEquals(draftLine.getExtendedPrice(), text(verified, "extendedPrice"))) {
            return false;
        }

        return hasComparableValue(draftLine.getQuantity(), text(verified, "quantity"))
                || hasComparableValue(draftLine.getUnitPrice(), text(verified, "unitPrice"))
                || hasComparableValue(draftLine.getExtendedPrice(), text(verified, "extendedPrice"));
    }

    private boolean hasComparableValue(String left, String right) {
        return StringUtils.hasText(left) && StringUtils.hasText(right);
    }

    private void mergeLineFields(
            String fileName,
            String invoiceNo,
            InvoiceOcrLineRes draftLine,
            JsonNode verified,
            MatchType matchType
    ) {
        String verifiedMaterialNo = text(verified, "materialNo");
        String verifiedLineNo = text(verified, "lineNo");

        if (shouldApplyMaterialNo(draftLine.getMaterialNo(), verifiedMaterialNo, matchType)) {
            String before = draftLine.getMaterialNo();
            draftLine.setMaterialNo(verifiedMaterialNo.trim());
            if (!Objects.equals(normalizeKey(before), normalizeKey(verifiedMaterialNo))) {
                log.info(
                        "OCR Material materialNo 변경 - fileName: {}, invoiceNo: {}, matchType: {}, "
                                + "draftLineNo: {}, draftMaterialNo: {} -> {}, verifiedLineNo: {}",
                        fileName,
                        invoiceNo,
                        matchType,
                        draftLine.getLineNo(),
                        before,
                        verifiedMaterialNo,
                        verifiedLineNo
                );
            }
        } else if (StringUtils.hasText(draftLine.getMaterialNo())
                && StringUtils.hasText(verifiedMaterialNo)
                && !Objects.equals(
                        normalizeKey(draftLine.getMaterialNo()),
                        normalizeKey(verifiedMaterialNo))) {
            log.info(
                    "OCR Material materialNo 유지(신뢰도 부족) - fileName: {}, invoiceNo: {}, matchType: {}, "
                            + "draftLineNo: {}, draftMaterialNo: {}, verifiedLineNo: {}, verifiedMaterialNo: {}",
                    fileName,
                    invoiceNo,
                    matchType,
                    draftLine.getLineNo(),
                    draftLine.getMaterialNo(),
                    verifiedLineNo,
                    verifiedMaterialNo
            );
        }

        if (shouldApplyLineNo(draftLine.getLineNo(), verifiedLineNo, matchType)) {
            String before = draftLine.getLineNo();
            draftLine.setLineNo(verifiedLineNo.trim());
            if (!Objects.equals(normalizeKey(before), normalizeKey(verifiedLineNo))) {
                log.info(
                        "OCR Material lineNo 변경 - fileName: {}, invoiceNo: {}, matchType: {}, "
                                + "draftLineNo: {} -> {}, draftMaterialNo: {}, verifiedMaterialNo: {}",
                        fileName,
                        invoiceNo,
                        matchType,
                        before,
                        verifiedLineNo,
                        draftLine.getMaterialNo(),
                        verifiedMaterialNo
                );
            }
        } else if (StringUtils.hasText(draftLine.getLineNo())
                && StringUtils.hasText(verifiedLineNo)
                && !Objects.equals(
                        normalizeKey(draftLine.getLineNo()),
                        normalizeKey(verifiedLineNo))) {
            log.info(
                    "OCR Material lineNo 유지(신뢰도 부족) - fileName: {}, invoiceNo: {}, matchType: {}, "
                            + "draftLineNo: {}, verifiedLineNo: {}, draftMaterialNo: {}, verifiedMaterialNo: {}",
                    fileName,
                    invoiceNo,
                    matchType,
                    draftLine.getLineNo(),
                    verifiedLineNo,
                    draftLine.getMaterialNo(),
                    verifiedMaterialNo
            );
        }
    }

    private boolean shouldApplyMaterialNo(String draftValue, String verifiedValue, MatchType matchType) {
        if (!StringUtils.hasText(verifiedValue)) {
            return false;
        }
        if (!StringUtils.hasText(draftValue)) {
            return matchType != MatchType.NONE;
        }
        if (Objects.equals(normalizeKey(draftValue), normalizeKey(verifiedValue))) {
            return false;
        }
        return matchType == MatchType.EXACT_LINE_NO
                || matchType == MatchType.UNIQUE_FIELD_MATCH
                || matchType == MatchType.SINGLE_ITEM_FALLBACK;
    }

    private boolean shouldApplyLineNo(String draftValue, String verifiedValue, MatchType matchType) {
        if (!StringUtils.hasText(verifiedValue)) {
            return false;
        }
        if (!StringUtils.hasText(draftValue)) {
            return matchType == MatchType.EXACT_LINE_NO
                    || matchType == MatchType.SINGLE_ITEM_FALLBACK
                    || matchType == MatchType.UNIQUE_FIELD_MATCH;
        }
        if (Objects.equals(normalizeKey(draftValue), normalizeKey(verifiedValue))) {
            return false;
        }
        // 보조 매칭인데 기존 lineNo가 있으면 AI의 다른 lineNo로 덮지 않음
        if (matchType == MatchType.UNIQUE_FIELD_MATCH) {
            return false;
        }
        return matchType == MatchType.EXACT_LINE_NO || matchType == MatchType.SINGLE_ITEM_FALLBACK;
    }

    private static String normalizeKey(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        return value.trim().toLowerCase(Locale.ROOT);
    }

    /** 숫자면 정규화 비교, 실패 시 문자열(정규화 키) 비교. 한쪽만 있으면 false. 둘 다 없으면 true(해당 필드 스킵). */
    boolean numericOrTextEquals(String left, String right) {
        boolean leftBlank = !StringUtils.hasText(left);
        boolean rightBlank = !StringUtils.hasText(right);
        if (leftBlank && rightBlank) {
            return true;
        }
        if (leftBlank || rightBlank) {
            return false;
        }

        BigDecimal leftNum = tryParseDecimal(left);
        BigDecimal rightNum = tryParseDecimal(right);
        if (leftNum != null && rightNum != null) {
            return leftNum.compareTo(rightNum) == 0;
        }
        return Objects.equals(normalizeKey(left), normalizeKey(right));
    }

    private static BigDecimal tryParseDecimal(String raw) {
        if (!StringUtils.hasText(raw)) {
            return null;
        }
        try {
            String normalized = raw.trim().replace(",", "");
            if (!StringUtils.hasText(normalized)) {
                return null;
            }
            return new BigDecimal(normalized).stripTrailingZeros();
        } catch (Exception ex) {
            return null;
        }
    }

    private static String text(JsonNode node, String field) {
        if (node == null || !node.has(field) || node.get(field).isNull()) {
            return null;
        }
        String value = node.get(field).asText();
        return StringUtils.hasText(value) ? value.trim() : null;
    }

    private static String blankToEmpty(String value) {
        return value == null ? "" : value;
    }

    private enum MatchType {
        EXACT_LINE_NO,
        UNIQUE_FIELD_MATCH,
        SINGLE_ITEM_FALLBACK,
        NONE
    }

    private record LineMatch(int index, MatchType type) {
        static LineMatch none() {
            return new LineMatch(-1, MatchType.NONE);
        }
    }
}
